import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import zlib from "node:zlib";

/**
 * Downloads pages from the public internet only. Feeds and search results decide which
 * addresses are opened, so a page must never be able to point the server at itself, at its
 * private network, or at a cloud provider's internal address.
 */

export const USER_AGENT = "TechfamzBot/1.0 (+https://www.techfamz.com)";
const MAX_REDIRECTS = 5;

const privateV4 = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const)
  privateV4.addSubnet(net, bits, "ipv4");

// Only 2000::/3 is public. The rest of the list are parts of it that carry other addresses.
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");
const specialV6 = new BlockList();
for (const [net, bits] of [["2001::", 32], ["2001:db8::", 32], ["2002::", 16]] as const) specialV6.addSubnet(net, bits, "ipv6");

export function isPrivateAddress(ip: string): boolean {
  const kind = isIP(ip);
  if (kind === 4) return privateV4.check(ip, "ipv4");
  if (kind === 6) return !publicV6.check(ip, "ipv6") || specialV6.check(ip, "ipv6");
  return true;
}

export type Page = { status: number; url: string; body: string };
export type FetchOptions = { maxBytes?: number; timeoutMs?: number };

const notPublic = (url: string) => new Error(`${url.slice(0, 200)} is not a public web address`);

function decode(body: Buffer, contentType: string): string {
  const declared =
    /charset=["']?([\w-]+)/i.exec(contentType)?.[1] ??
    /<meta[^>]+charset=["']?([\w-]+)|^<\?xml[^>]+encoding=["']([\w-]+)/i.exec(body.subarray(0, 2048).toString("latin1"))?.slice(1).find(Boolean) ??
    "utf-8";
  try {
    return new TextDecoder(declared).decode(body);
  } catch {
    return new TextDecoder().decode(body);
  }
}

export function createFetcher(rules: { isBlocked: (ip: string) => boolean; ports: string[] }) {
  // The connection uses the address checked here, so a name cannot change its answer in between.
  const lookup: LookupFunction = (hostname, options, done) => {
    dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
      if (error) return done(error, "", 0);
      if (addresses.length === 0 || addresses.some((a) => rules.isBlocked(a.address))) return done(notPublic(hostname), "", 0);
      if (options.all) return done(null, addresses);
      done(null, addresses[0].address, addresses[0].family);
    });
  };

  function check(address: string): URL {
    if (!URL.canParse(address)) throw notPublic(address);
    const url = new URL(address);
    const literal = url.hostname.replace(/^\[|\]$/g, "");
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw notPublic(address);
    if (!rules.ports.includes(url.port)) throw notPublic(address);
    if (isIP(literal) && rules.isBlocked(literal)) throw notPublic(address);
    return url;
  }

  function request(url: URL, maxBytes: number, signal: AbortSignal) {
    return new Promise<{ status: number; location?: string; body: string }>((resolve, reject) => {
      const req = (url.protocol === "https:" ? https : http).get(
        url,
        {
          lookup,
          signal,
          headers: {
            "User-Agent": USER_AGENT,
            Accept: "text/html,application/xhtml+xml,application/xml,text/xml,text/plain;q=0.9,*/*;q=0.5",
            "Accept-Encoding": "gzip, br",
          },
        },
        (res) => {
          const status = res.statusCode ?? 0;
          const fail = (error: Error) => {
            res.destroy();
            reject(error);
          };
          if (status >= 300 && status < 400 && res.headers.location) {
            res.destroy();
            return resolve({ status, location: res.headers.location, body: "" });
          }
          const encoding = res.headers["content-encoding"];
          const stream =
            encoding === "gzip" ? res.pipe(zlib.createGunzip()) : encoding === "br" ? res.pipe(zlib.createBrotliDecompress()) : res;
          const chunks: Buffer[] = [];
          let size = 0;
          stream.on("data", (chunk: Buffer) => {
            size += chunk.length;
            if (size > maxBytes) return fail(new Error(`${url.hostname}: the page is too large`));
            chunks.push(chunk);
          });
          stream.on("end", () => resolve({ status, body: decode(Buffer.concat(chunks), res.headers["content-type"] ?? "") }));
          stream.on("error", fail);
          res.on("error", fail);
        }
      );
      req.on("error", reject);
    });
  }

  return async function get(address: string, { maxBytes = 2_000_000, timeoutMs = 15_000 }: FetchOptions = {}): Promise<Page> {
    const signal = AbortSignal.timeout(timeoutMs);
    let url = check(address);
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      let answer;
      try {
        answer = await request(url, maxBytes, signal);
      } catch (error) {
        throw signal.aborted ? new Error(`${url.hostname} took too long to answer`) : error;
      }
      if (answer.location === undefined) return { status: answer.status, url: url.href, body: answer.body };
      url = check(URL.canParse(answer.location, url) ? new URL(answer.location, url).href : answer.location);
    }
    throw new Error(`${url.hostname}: too many redirects`);
  };
}

/** Reads one public page. Throws when it cannot; a 404 or 403 is returned with its status. */
export const fetchPublic = createFetcher({ isBlocked: isPrivateAddress, ports: ["", "80", "443"] });
