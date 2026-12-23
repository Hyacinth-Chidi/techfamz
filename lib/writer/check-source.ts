/** Looks at a website before the owner adds it: does it work, and what does it say about AI? */
import { parseFeed } from "./feeds.ts";
import { readRobots } from "./robots.ts";
import { fetchPublic } from "./safe-fetch.ts";

const DAY = 24 * 3_600_000;
/** Some feeds carry their whole archive, and some sites are slow. */
export const FEED_LIMITS = { maxBytes: 8_000_000, timeoutMs: 25_000 };

/** A site's robots.txt. Empty when it has none, null when it cannot be read right now. */
export async function fetchRobots(origin: string): Promise<string | null> {
  const answer = await fetchPublic(`${origin}/robots.txt`, { maxBytes: 600_000 }).catch(() => null);
  if (answer?.status === 200) return answer.body;
  return answer && answer.status >= 400 && answer.status < 500 ? "" : null;
}

export const hostOf = (address: string) => (URL.canParse(address) ? new URL(address).hostname : address).toLowerCase().replace(/^www\./, "");

/**
 * The website most of a feed's stories are on. It can differ from the feed's own address: the
 * BBC's feed is on feeds.bbci.co.uk, its stories and its rules are on bbc.com. Null for a feed
 * that links to many websites, such as Hacker News.
 */
export function mainSite(storyUrls: string[]): string | null {
  const counts = new Map<string, number>();
  for (const url of storyUrls) counts.set(hostOf(url), (counts.get(hostOf(url)) ?? 0) + 1);
  const [site, count] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? [];
  return site && count && count * 2 > storyUrls.length ? site : null;
}

/** `rules` are the site's own lines against AI or scraping. The owner decides after reading them. */
export type SiteCheck = { ok: true; rules: string[] } | { ok: false; error: string; forbidden?: boolean };

export async function checkSite(address: string): Promise<SiteCheck> {
  const { origin, hostname, pathname, search } = new URL(address);
  const robots = await fetchRobots(origin);
  if (robots === null) return { ok: false, error: `The rules of ${hostname} (robots.txt) could not be read. Try again later.` };
  const verdict = readRobots(robots, pathname + search);
  if (!verdict.pathAllowed) return { ok: false, forbidden: true, error: `${hostname} asks robots not to open this address, so the writer cannot use it.` };
  return {
    ok: true,
    rules: [
      ...(verdict.aiBotsBlocked.length > 0 ? [`It blocks these AI robots by name: ${verdict.aiBotsBlocked.join(", ")}`] : []),
      ...verdict.restrictions.slice(0, 5).map((line) => line.replace(/^[-*\s]+/, "").slice(0, 400)),
    ],
  };
}

/** One name that answers is enough, but a refusal under either name counts. */
export function combineChecks(checks: SiteCheck[]): SiteCheck {
  const refusal = checks.find((c) => !c.ok && c.forbidden);
  if (refusal) return refusal;
  const readable = checks.filter((c) => c.ok);
  return readable.length > 0 ? { ok: true, rules: [...new Set(readable.flatMap((c) => c.rules))] } : checks[0];
}

/** Checks a site given by name, such as "techcabal.com". */
export async function checkWebsite(site: string): Promise<SiteCheck> {
  return combineChecks(await Promise.all([checkSite(`https://${site}/`), checkSite(`https://www.${site}/`)]));
}

export type FeedCheck = { ok: true; rules: string[]; lastDay: number; newest: string | null } | { ok: false; error: string };

export async function checkFeed(feedUrl: string): Promise<FeedCheck> {
  const site = await checkSite(feedUrl);
  if (!site.ok) return site;
  const now = new Date();
  let page;
  try {
    page = await fetchPublic(feedUrl, FEED_LIMITS);
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "The feed could not be read." };
  }
  if (page.status !== 200) return { ok: false, error: `The site answered with HTTP ${page.status}.` };
  let stories;
  try {
    stories = await parseFeed(page.body, feedUrl, now);
  } catch {
    return { ok: false, error: "This address is not a news feed. Look for a link called RSS on the website, often ending in /feed." };
  }
  if (stories.length === 0) return { ok: false, error: "This feed has no stories." };
  stories.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  const home = mainSite(stories.map((s) => s.url));
  const story = home !== null && home !== hostOf(feedUrl) ? stories.find((s) => hostOf(s.url) === home) : undefined;
  const storySite = story ? await checkSite(story.url) : null;
  if (storySite && !storySite.ok) return storySite;

  return {
    ok: true,
    rules: [...new Set([...site.rules, ...(storySite?.rules ?? [])])],
    lastDay: stories.filter((s) => now.getTime() - s.publishedAt.getTime() < DAY).length,
    newest: stories[0].title,
  };
}
