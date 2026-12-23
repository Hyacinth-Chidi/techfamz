// Checks every package in package-lock.json against the OSV database (https://osv.dev),
// which includes known malware as well as security holes.
//
//   node scripts/check-packages.mjs            fails on any malware or security report
//   node scripts/check-packages.mjs --malware  fails on malware only
import { readFile } from "node:fs/promises";

const malwareOnly = process.argv.includes("--malware");
const lock = JSON.parse(await readFile(new URL("../package-lock.json", import.meta.url), "utf8"));

const seen = new Map();
for (const [path, info] of Object.entries(lock.packages)) {
  if (!path || !info.version || info.link) continue;
  const name = info.name ?? path.slice(path.lastIndexOf("node_modules/") + "node_modules/".length);
  seen.set(`${name}@${info.version}`, { name, version: info.version });
}
const packages = [...seen.values()];

const reports = [];
for (let i = 0; i < packages.length; i += 400) {
  const batch = packages.slice(i, i + 400);
  const res = await fetch("https://api.osv.dev/v1/querybatch", {
    method: "POST",
    body: JSON.stringify({
      queries: batch.map((p) => ({ package: { ecosystem: "npm", name: p.name }, version: p.version })),
    }),
    signal: AbortSignal.timeout(40_000),
  });
  if (!res.ok) throw new Error(`OSV answered HTTP ${res.status}`);
  const { results } = await res.json();
  results.forEach((r, k) => {
    if (r.vulns) reports.push({ ...batch[k], ids: r.vulns.map((v) => v.id) });
  });
}

const malware = reports.filter((r) => r.ids.some((id) => id.startsWith("MAL-")));
for (const r of reports) console.log(`${r.name}@${r.version}: ${r.ids.join(", ")}`);
console.log(`${packages.length} packages checked. Malware: ${malware.length}. Packages with security reports: ${reports.length}.`);
process.exitCode = (malwareOnly ? malware : reports).length > 0 ? 1 : 0;
