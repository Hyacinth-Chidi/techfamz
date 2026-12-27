/**
 * Finds a second source for a story without paying for a search: other feeds that report the
 * same event, and the original source that the article itself links to.
 */
import { sameStory } from "./checks.ts";
import { BLOCKED_SITES, OFFICIAL_SITES } from "./config.ts";
import type { Headline } from "./types.ts";

export const siteOf = (url: string) => new URL(url).hostname.toLowerCase().replace(/^www\./, "");

/** Who owns a website: "news.un.org" and "press.un.org" are both "un.org", so they confirm nothing for each other. */
function ownerOf(site: string): string {
  const labels = site.split(".");
  if (labels.at(-1) === "google") return "google";
  const countryEnding = labels.length > 2 && labels.at(-1)!.length === 2 && /^(co|com|org|net|gov|edu|ac)$/.test(labels.at(-2)!);
  return labels.slice(countryEnding ? -3 : -2).join(".");
}
export const sameSite = (a: string, b: string) => ownerOf(a) === ownerOf(b);

const within = (site: string, list: readonly string[]) => list.some((s) => site === s || site.endsWith(`.${s}`));

/** True for an organisation's own website, where its announcement is the original source. */
export function isOfficial(url: string): boolean {
  return OFFICIAL_SITES.some((entry) => {
    const [site, ...path] = entry.split("/");
    return within(siteOf(url), [site]) && new URL(url).pathname.startsWith(`/${path.join("/")}`);
  });
}

/* ─── Links in the article ─── */

/** Pages that anyone can write, shops, and short links that hide where they go. */
const NOT_SOURCES = (
  "x.com twitter.com t.co facebook.com fb.com instagram.com threads.net linkedin.com lnkd.in youtube.com youtu.be tiktok.com reddit.com t.me telegram.org " +
  "whatsapp.com wa.me bsky.app discord.com discord.gg pinterest.com quora.com medium.com substack.com dev.to hashnode.dev wordpress.com blogspot.com tumblr.com " +
  "wikipedia.org play.google.com docs.google.com drive.google.com forms.gle eventbrite.com patreon.com paypal.com gofundme.com bit.ly tinyurl.com ow.ly buff.ly goo.gl"
).split(" ");
const FILE = /\.(pdf|zip|gz|docx?|xlsx?|pptx?|csv|xml|json|png|jpe?g|gif|svg|webp|mp[34]|exe|dmg|apk)$/i;
const TRACKING = /^(utm_|fbclid$|gclid$|mc_|ref$)/i;

/** True for a website the writer may look at when only a link leads there. Its robots.txt is still read first. */
export const mayFollow = (url: string) => !within(siteOf(url), NOT_SOURCES) && !within(siteOf(url), BLOCKED_SITES);

/** The links of an article that may lead to its original source, in the order they appear. */
export function originalLinks(links: string[], pageUrl: string): string[] {
  const found = new Set<string>();
  for (const link of links) {
    if (!URL.canParse(link, pageUrl)) continue;
    const url = new URL(link, pageUrl);
    if (!/^https?:$/.test(url.protocol) || (url.pathname === "/" && !url.search) || FILE.test(url.pathname)) continue;
    if (sameSite(siteOf(url.href), siteOf(pageUrl)) || !mayFollow(url.href)) continue;
    url.hash = "";
    for (const name of [...url.searchParams.keys()]) if (TRACKING.test(name)) url.searchParams.delete(name);
    found.add(url.href);
  }
  return [...found];
}

/* ─── Other reports of the same event ─── */

const COMMON = new Set(
  ("the and for with from into onto over after before about against amid during per via are was were been being has have had its this that these those will would can could may might must not " +
    "new says said say more most than then how why what who when where which while their his her they she you your our out off all any some two one three first last year years day days week weeks month " +
    "months today get gets make makes made also but just updated breaking exclusive full list best top january february march april june july august september october november december").split(" ")
);
const wordsIn = (text: string) =>
  (text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f'’]/g, "").match(/[\p{L}\p{N}]+/gu) ?? [])
    .filter((w) => w.length > 2 && !COMMON.has(w) && !/^20\d\d$/.test(w))
    .map((w) => w.replace(/ies$/, "y").replace(/(?<=\w{4})(ing|ed|es|s)$/, ""));

/** Amounts, dates and counts. A year alone says nothing about one event. */
const numbersIn = (text: string) => new Set((text.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/,/g, "").replace(/\.$/, "")).filter((n) => n.length > 1 && !/^20\d\d$/.test(n)));

/**
 * True when a page tells the same news, and not only names the same company or person. Measured on
 * 105 linked pages of 23 to 27 December 2026: original reports share 40% or more of the story's words,
 * or 30% and one of its numbers. Profiles, product pages and older background share less.
 */
export function confirms(story: string, page: string): boolean {
  const [own, other] = [story.slice(0, 4000), page.slice(0, 8000)];
  const words = new Set(wordsIn(own));
  const known = new Set(wordsIn(other));
  const share = [...words].filter((w) => known.has(w)).length / (words.size || 1);
  const numbers = numbersIn(other);
  return share >= 0.4 || (share >= 0.3 && [...numbersIn(own)].some((n) => numbers.has(n)));
}

const MAX_APART = 72 * 3_600_000;
const ALIKE = 0.17;

/**
 * Finds the reports of one event among many headlines. Rare words count most: "Ebonyi" says far more
 * than "killed". It was set on 197 real headlines of 23 to 27 December 2026.
 */
export function storyMatcher(pool: Headline[]): (story: Headline) => Headline[] {
  const seenIn = new Map<string, number>();
  const read = (h: Headline) => {
    const title = new Set(wordsIn(h.title));
    return { title, all: new Set([...title, ...wordsIn((h.summary || h.fullText || "").slice(0, 600))]) };
  };
  const docs = pool.map((h) => ({ h, words: read(h) }));
  for (const { words } of docs) for (const w of words.all) seenIn.set(w, (seenIn.get(w) ?? 0) + 1);
  const weigh = ({ title, all }: ReturnType<typeof read>) => {
    const weights = new Map([...all].map((w) => [w, (title.has(w) ? 2 : 1) * Math.log(1 + pool.length / (seenIn.get(w) ?? 1))]));
    return { title, weights, length: Math.hypot(...weights.values()) };
  };
  const weighed = docs.map(({ h, words }) => ({ h, ...weigh(words) }));

  return (story) => {
    const own = weigh(read(story));
    const site = siteOf(story.url);
    return weighed
      .filter(({ h }) => h.id !== story.id && !sameSite(siteOf(h.url), site) && Math.abs(h.publishedAt.getTime() - story.publishedAt.getTime()) <= MAX_APART)
      .map((other) => {
        const shared = [...own.weights.keys()].filter((w) => other.weights.has(w));
        const alike = shared.reduce((sum, w) => sum + own.weights.get(w)! * other.weights.get(w)!, 0) / (own.length * other.length || 1);
        const inTitles = shared.filter((w) => own.title.has(w) && other.title.has(w)).length;
        const same = sameStory(story.title, other.h.title) || (alike >= ALIKE && shared.length >= 4 && inTitles >= 2);
        return { h: other.h, alike, same };
      })
      .filter((x) => x.same)
      .sort((a, b) => b.alike - a.alike)
      .map((x) => x.h);
  };
}

export const relatedHeadlines = (story: Headline, pool: Headline[]) => storyMatcher(pool)(story);
