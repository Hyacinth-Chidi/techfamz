import { test } from "node:test";
import assert from "node:assert/strict";
import { confirms, isOfficial, originalLinks, relatedHeadlines, sameSite } from "./evidence.ts";
import type { Headline } from "./types.ts";

const PAGE = "https://siliconangle.com/2026/12/27/texas-bill/";

test("keeps links to other websites, in order and once", () => {
  assert.deepEqual(
    originalLinks(["https://capitol.texas.gov/bill/1#top", "/other-story", "https://capitol.texas.gov/bill/1", "https://secureainow.org/news/texas?utm_source=x"], PAGE),
    ["https://capitol.texas.gov/bill/1", "https://secureainow.org/news/texas"]
  );
});
test("leaves out the same website, front pages, files and broken addresses", () => {
  assert.deepEqual(originalLinks(["https://research.siliconangle.com/report", "https://openai.com/", "https://x.test/paper.pdf", "https://x.test/a.zip", "mailto:a@b.test", "http://", "javascript:void(0)"], PAGE), []);
});
test("leaves out social networks, blogs anyone can write, shops and short links", () => {
  assert.deepEqual(originalLinks(["https://x.com/a/status/1", "https://www.linkedin.com/posts/abc", "https://dev.to/someone/post", "https://medium.com/@a/story", "https://name.substack.com/p/post", "https://en.wikipedia.org/wiki/Paradox", "https://bit.ly/abcdef", "https://www.youtube.com/watch?v=1"], PAGE), []);
});
test("leaves out websites whose written terms forbid it", () => {
  assert.deepEqual(originalLinks(["https://www.bbc.co.uk/news/1", "https://blog.cloudflare.com/radar", "https://github.com/a/b", "https://aws.amazon.com/blogs/new", "https://techcrunch.com/2026/story"], PAGE), []);
});

test("an organisation's own website is official, a look-alike is not", () => {
  assert.ok(isOfficial("https://openai.com/index/new-model") && isOfficial("https://www.nasa.gov/news") && isOfficial("https://press.un.org/en/2026/sc1.doc.htm"));
  assert.ok(!isOfficial("https://siliconangle.com/a") && !isOfficial("https://notopenai.com/a") && !isOfficial("https://openai.com.evil.test/a"));
});

test("a government's travel advice and guidance pages are not announcements", () => {
  assert.ok(isOfficial("https://www.gov.uk/government/news/new-aid") && isOfficial("https://www.gov.uk/government/speeches/un-statement"));
  assert.ok(!isOfficial("https://www.gov.uk/foreign-travel-advice/lebanon") && !isOfficial("https://www.gov.uk/government/publications/cuba-information-for-victims"));
});
test("two websites of one organisation count as one", () => {
  assert.ok(sameSite("press.un.org", "news.un.org") && sameSite("blog.google", "deepmind.google") && sameSite("news.bbc.co.uk", "bbc.co.uk"));
  assert.ok(!sameSite("openai.com", "infoq.com") && !sameSite("guardian.co.uk", "bbc.co.uk") && !sameSite("a.com.ng", "b.com.ng"));
});

const REPORT = "Redis said on Monday that attackers used stolen passwords to enter its development systems. The company found the break-in on 19 December and closed 214 accounts. Customer databases were not touched, Redis said, and an outside firm is checking the logs.";
test("a page confirms a story when it tells much of the same", () => {
  assert.ok(confirms(REPORT, "On 19 December we found that someone entered our development systems with stolen passwords. We closed 214 accounts. No customer databases were touched. An outside firm is checking our logs. We are sorry."));
});
test("a page about the same company or person confirms nothing", () => {
  assert.ok(!confirms(REPORT, "Redis is the fast database for developers. Protect your account with passwords and a second step. Start free today, or talk to the company about a plan for your systems."));
});
test("a page with less in common needs one number of the story, and a year is not enough", () => {
  const less = (extra: string) => `Redis attackers entered systems with stolen passwords. Customer databases are safe. ${extra} Readers ask us what they should do now, so here is our long guide with many other tips.`;
  assert.ok(confirms(REPORT, less("They closed 214 accounts.")));
  assert.ok(!confirms(`${REPORT} It was the worst case of 2026.`, less("This is our guide for 2026.")));
});

let n = 0;
const h = (site: string, title: string, summary = "", hours = 1): Headline => ({
  id: `h${++n}`, topicId: "news", title, summary, url: `https://${site}/${n}`, publishedAt: new Date(Date.UTC(2026, 11, 27, 12 - hours)), fullText: null,
});
const POOL = [
  h("premiumtimesng.com", "12 killed during stampede as Ebonyi residents struggle for Christmas rice", "Twelve residents of Ebonyi State died in a stampede while rice was shared for Christmas."),
  h("channelstv.com", "UPDATED: Ebonyi Stampede Death Toll Rises To 12", "The number of residents who died in the Ebonyi Christmas stampede has risen to twelve."),
  h("channelstv.com", "Nine Women Die In Stampede At French Rapper Tiakola's Concert In Cameroon", "Nine women died in Yaounde when a crowd rushed to a concert."),
  h("premiumtimesng.com", "2027: Why Tinubu will win in Northern Nigeria", "A former governor says the president will win the north."),
  h("infoq.com", "Netflix at QCon: One Infrastructure, Every Model", "How Netflix serves its models."),
  h("techcabal.com", "MTN Uganda wins mobile money copyright case", "A court ruled for MTN Uganda."),
];
test("finds the same event under another headline, and nothing else", () => {
  assert.deepEqual(relatedHeadlines(POOL[0], POOL).map((x) => x.title), [POOL[1].title]);
  assert.deepEqual(relatedHeadlines(POOL[1], POOL).map((x) => x.title), [POOL[0].title]);
  for (const other of POOL.slice(2)) assert.deepEqual(relatedHeadlines(other, POOL), [], other.title);
});
test("reports on the same website are not a second report", () => {
  const pool = [POOL[0], h("news.premiumtimesng.com", "Ebonyi stampede: 12 residents killed over Christmas rice", POOL[0].summary)];
  assert.deepEqual(relatedHeadlines(pool[0], pool), []);
});
