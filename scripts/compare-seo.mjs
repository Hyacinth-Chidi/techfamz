// Compares what search engines read on the same pages of two servers, to prove that a change
// left the SEO setup alone. It only downloads HTML, so it never counts as a post view.
//
//   node scripts/compare-seo.mjs https://www.techfamz.com http://localhost:3000
//
// It checks every page in the first server's sitemap. To check only some, add their paths
// without the leading slash (Git Bash on Windows rewrites "/about"): ... about blog
import { Parser } from "htmlparser2";

const [, , baseA, baseB, ...only] = process.argv;
if (!baseA || !baseB) {
  console.error("Usage: node scripts/compare-seo.mjs <baseA> <baseB> [path...]");
  process.exit(2);
}

async function load(base, path) {
  const res = await fetch(new URL(path, base), { signal: AbortSignal.timeout(45_000), redirect: "manual" });
  return { status: res.status, body: await res.text() };
}

/** Everything a search engine relies on, as sorted plain strings. */
function seoFacts(html) {
  const facts = [];
  let capture = null;
  const parser = new Parser({
    onopentag(name, a) {
      if (name === "html") facts.push(`lang: ${a.lang}`);
      const key = a.name ?? a.property;
      if (name === "meta" && key && key !== "next-size-adjust") facts.push(`meta ${key}: ${a.content}`);
      if (name === "link" && /^(canonical|alternate|manifest|icon|shortcut icon|apple-touch-icon)$/.test(a.rel ?? "")) {
        facts.push(`link ${a.rel}: ${(a.href ?? "").replace(/\?.*$/, "")}`);
      }
      if (name === "nav" && a["aria-label"] === "Breadcrumb") facts.push("breadcrumb: yes");
      if (name === "title" || name === "h1") capture = { name, text: "" };
      if (name === "script" && a.type === "application/ld+json") capture = { name: "json-ld", text: "" };
    },
    ontext(text) {
      if (capture) capture.text += text;
    },
    onclosetag(name) {
      if (!capture || !(name === capture.name || (name === "script" && capture.name === "json-ld"))) return;
      const text = capture.name === "json-ld" ? JSON.stringify(JSON.parse(capture.text)) : capture.text.replace(/\s+/g, " ").trim();
      facts.push(`${capture.name}: ${text}`);
      capture = null;
    },
  });
  parser.write(html);
  parser.end();
  return facts.sort();
}

async function allPaths() {
  const { body } = await load(baseA, "/sitemap.xml");
  const pages = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (pages.length === 0) throw new Error("The sitemap lists no pages");
  return [...pages, "/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/this-page-does-not-exist"];
}

const queue = only.length > 0 ? only.map((p) => `/${p.replace(/^\//, "")}`) : await allPaths();
const total = queue.length;
let differences = 0;

async function worker() {
  for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
    const [a, b] = await Promise.all([load(baseA, path), load(baseB, path)]);
    const isHtml = /<html/i.test(a.body);
    const factsA = isHtml ? seoFacts(a.body) : a.body.trim().split(/\r?\n/);
    const factsB = isHtml ? seoFacts(b.body) : b.body.trim().split(/\r?\n/);
    const onlyA = factsA.filter((f) => !factsB.includes(f));
    const onlyB = factsB.filter((f) => !factsA.includes(f));
    if (a.status !== b.status) {
      onlyA.push(`HTTP ${a.status}`);
      onlyB.push(`HTTP ${b.status}`);
    }
    differences += onlyA.length + onlyB.length;
    console.log(`${onlyA.length + onlyB.length === 0 ? "same     " : "DIFFERENT"} ${path} (${factsA.length} items)`);
    for (const f of onlyA) console.log(`   only on ${baseA}: ${f.slice(0, 220)}`);
    for (const f of onlyB) console.log(`   only on ${baseB}: ${f.slice(0, 220)}`);
  }
}

await Promise.all(Array.from({ length: 6 }, worker));
console.log(`${total} addresses compared. Differences: ${differences}.`);
process.exitCode = differences > 0 ? 1 : 0;
