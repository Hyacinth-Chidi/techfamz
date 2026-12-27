// Compares the text visitors can read on the same pages of two servers, to prove that a new
// design lost nothing. It only downloads HTML, so it never counts as a post view.
//
//   node scripts/compare-text.mjs https://www.techfamz.com http://localhost:3000
//
// It checks every page in the first server's sitemap. To check only some, add their paths
// without the leading slash (Git Bash on Windows rewrites "/about"): ... about blog
import { missingText, visibleText } from "../lib/checks/visible-text.ts";

const [, , baseA, baseB, ...only] = process.argv;
if (!baseA || !baseB) {
  console.error("Usage: node scripts/compare-text.mjs <baseA> <baseB> [path...]");
  process.exit(2);
}

async function load(base, path) {
  const res = await fetch(new URL(path, base), { signal: AbortSignal.timeout(45_000) });
  return { status: res.status, text: visibleText(await res.text()).map((block) => block.replace(/\s*[·•]\s*/g, " ").trim()) }; // dots between words are decoration
}

let paths = only.map((p) => `/${p}`);
if (paths.length === 0) {
  const xml = await (await fetch(new URL("/sitemap.xml", baseA))).text();
  paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

const queue = [...paths];
let different = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const path = queue.shift();
    const [a, b] = await Promise.all([load(baseA, path), load(baseB, path)]);
    const gone = missingText(a.text, b.text);
    const added = missingText(b.text, a.text);
    if (a.status === b.status && gone.length === 0 && added.length === 0) continue;
    different++;
    console.log(`\n${path} (${a.status}, ${b.status})`);
    for (const block of gone) console.log(`  - ${block.slice(0, 200)}`);
    for (const block of added) console.log(`  + ${block.slice(0, 200)}`);
  }
}));
console.log(`\n${paths.length} pages, ${different} with different text`);
