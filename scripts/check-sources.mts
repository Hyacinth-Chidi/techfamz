// Tests the websites the AI writer starts with: do they answer, are there new stories, can the
// pages be read, and what do their rules (robots.txt) say about AI?
//
//   node scripts/check-sources.mts                      the lists in lib/writer/config.ts
//   node scripts/check-sources.mts https://a.b/feed ... only these feeds, before adding them
//
// Run it again from the server: some sites answer a home connection but refuse a server.
// robots.txt is only half of the rules. Read a new site's terms of use as well.
import { DEFAULT_TOPICS } from "../lib/writer/config.ts";
import { FEED_LIMITS, checkFeed, checkWebsite, hostOf } from "../lib/writer/check-source.ts";
import { extractArticle } from "../lib/writer/extract.ts";
import { parseFeed } from "../lib/writer/feeds.ts";
import { fetchPublic } from "../lib/writer/safe-fetch.ts";

const HOUR = 3_600_000;
const AT_ONCE = 4;
/** The writer skips a page with less text than this. */
const READABLE_WORDS = 150;

type Row = { topic: string; source: string; ok: boolean; "24 h"?: number; "72 h"?: number; pages?: string; note: string };

async function readPage(url: string): Promise<number> {
  const page = await fetchPublic(url).catch(() => null);
  if (page?.status !== 200) return 0;
  return extractArticle(page.body).text.split(/\s+/).filter(Boolean).length;
}

async function feedRow(topic: string, name: string, url: string): Promise<Row> {
  const check = await checkFeed(url);
  if (!check.ok) return { topic, source: name, ok: false, note: check.error };
  const now = new Date();
  const stories = await fetchPublic(url, FEED_LIMITS).then((p) => parseFeed(p.body, url, now));
  const within = (hours: number) => stories.filter((s) => now.getTime() - s.publishedAt.getTime() < hours * HOUR).length;
  const words: number[] = [];
  for (const story of stories.slice(0, 2)) words.push(await readPage(story.url));
  const readable = words.filter((n) => n >= READABLE_WORDS).length;
  return {
    topic,
    source: name,
    ok: readable > 0 && check.rules.length === 0,
    "24 h": within(24),
    "72 h": within(72),
    pages: `${readable} of ${words.length} (${words.join(", ")} words)`,
    note: check.rules.join(" | ") || "no rule against AI in robots.txt",
  };
}

async function siteRow(topic: string, site: string): Promise<Row> {
  const check = await checkWebsite(site);
  if (!check.ok) return { topic, source: `search: ${site}`, ok: false, note: check.error };
  return { topic, source: `search: ${site}`, ok: check.rules.length === 0, note: check.rules.join(" | ") || "no rule against AI in robots.txt" };
}

type Job = { host: string; run: () => Promise<Row> };
const given = process.argv.slice(2);
const jobs: Job[] =
  given.length > 0
    ? given.map((url) => ({ host: hostOf(url), run: () => feedRow("given", hostOf(url), url) }))
    : DEFAULT_TOPICS.flatMap((t) => [
        ...t.feeds.map((f) => ({ host: hostOf(f.url), run: () => feedRow(t.name, f.name, f.url) })),
        ...t.searchSites.map((site) => ({ host: site, run: () => siteRow(t.name, site) })),
      ]);

// Jobs on one website wait for each other, so no site gets several visits at once
const bySite = [...Map.groupBy(jobs, (job) => job.host).values()];
const rows = new Map<Job, Row>();
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let site = bySite.shift(); site; site = bySite.shift()) {
      for (const job of site) rows.set(job, await job.run().catch((e: Error) => ({ topic: "?", source: job.host, ok: false, note: e.message })));
    }
  }),
);

let topic = "";
for (const job of jobs) {
  const row = rows.get(job)!;
  if (row.topic !== topic) console.log(`\n${(topic = row.topic)}`);
  const numbers = row.pages ? `24 h: ${row["24 h"]}, 72 h: ${row["72 h"]}, pages read: ${row.pages}. ` : "";
  console.log(`  ${row.ok ? "OK   " : "LOOK "} ${row.source}: ${numbers}${row.note.slice(0, 300)}`);
}
if ([...rows.values()].some((row) => !row.ok)) process.exitCode = 1;
