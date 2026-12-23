import { test, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { gzipSync } from "node:zlib";
import type { AddressInfo } from "node:net";
import { createFetcher, fetchPublic, isPrivateAddress } from "./safe-fetch.ts";

for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fc00::1", "fe80::1", "::ffff:127.0.0.1", "64:ff9b::7f00:1", "not an ip"])
  test(`blocks ${ip}`, () => assert.equal(isPrivateAddress(ip), true));
for (const ip of ["1.1.1.1", "172.32.0.1", "2606:4700:4700::1111"])
  test(`allows ${ip}`, () => assert.equal(isPrivateAddress(ip), false));

for (const u of ["file:///etc/passwd", "ftp://example.com/x", "http://localhost/", "http://127.0.0.1/", "http://[::1]/", "http://2130706433/", "http://example.com:5432/", "http://user:pw@example.com/", "nonsense"])
  test(`refuses ${u}`, () => assert.rejects(fetchPublic(u), /not a public web address/));

// A real server on this computer. The test fetcher allows 127.0.0.1 only, so that a redirect
// to any other private address still has to be refused.
const server = http.createServer((req, res) => {
  const path = req.url ?? "/";
  if (path === "/ok") return res.setHeader("content-type", "text/html; charset=utf-8").end(`<p>Café</p>${req.headers["user-agent"]}`);
  if (path === "/latin") return res.setHeader("content-type", "text/html; charset=iso-8859-1").end(Buffer.from("Caf\xe9", "latin1"));
  if (path === "/meta") return res.setHeader("content-type", "text/html").end(Buffer.from('<meta charset="windows-1252">Caf\xe9', "latin1"));
  if (path === "/hop") return res.writeHead(302, { location: "/ok" }).end();
  if (path === "/loop") return res.writeHead(302, { location: "/loop" }).end();
  if (path === "/inside") return res.writeHead(302, { location: "http://10.0.0.1/admin" }).end();
  if (path === "/gzip") return res.setHeader("content-encoding", "gzip").end(gzipSync("zipped text"));
  if (path === "/bomb") return res.setHeader("content-encoding", "gzip").end(gzipSync(Buffer.alloc(5_000_000)));
  if (path === "/big") return res.end(Buffer.alloc(60_000, "a"));
  if (path === "/drip") {
    const timer = setInterval(() => res.write("x"), 50);
    return void res.on("close", () => clearInterval(timer));
  }
  res.writeHead(404).end("missing");
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
after(() => server.close());
const { port } = server.address() as AddressInfo;
const base = `http://127.0.0.1:${port}`;
const get = createFetcher({ isBlocked: (ip) => ip !== "127.0.0.1", ports: [String(port)] });

test("reads a page and says who is asking", async () => {
  const r = await get(`${base}/ok`);
  assert.equal(r.status, 200);
  assert.ok(r.body.includes("Café"));
  assert.ok(r.body.includes("TechfamzBot/1.0 (+https://www.techfamz.com)"));
});
test("reads older text encodings", async () => {
  assert.equal((await get(`${base}/latin`)).body, "Café");
  assert.ok((await get(`${base}/meta`)).body.endsWith("Café"));
});
test("follows a redirect and reports the final address", async () => assert.equal((await get(`${base}/hop`)).url, `${base}/ok`));
test("reports a missing page instead of failing", async () => assert.equal((await get(`${base}/none`)).status, 404));
test("reads compressed pages", async () => assert.equal((await get(`${base}/gzip`)).body, "zipped text"));
test("refuses a redirect to a private address", () => assert.rejects(get(`${base}/inside`), /not a public web address/));
test("stops an endless redirect", () => assert.rejects(get(`${base}/loop`), /too many redirects/));
test("stops a page that is too large", () => assert.rejects(get(`${base}/big`, { maxBytes: 50_000 }), /too large/));
test("measures the size after decompression", () => assert.rejects(get(`${base}/bomb`), /too large/));
test("stops a server that never finishes", async () => {
  const start = Date.now();
  await assert.rejects(get(`${base}/drip`, { timeoutMs: 400 }), /too long/);
  assert.ok(Date.now() - start < 3000);
});
