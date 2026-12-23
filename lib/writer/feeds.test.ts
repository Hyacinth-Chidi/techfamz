import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFeed } from "./feeds.ts";

const NOW = new Date("2026-12-23T12:00:00Z");
const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ");
const RSS = `<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>Site</title>
<item><title>No date</title><link>https://site.test/a</link><description>Plain</description></item>
<item><title>Future</title><link>https://site.test/b</link><pubDate>Wed, 30 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title>Relative</title><link>/story</link><pubDate>Wed, 23 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title>No link</title><pubDate>Wed, 23 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title>Bad link</title><link>javascript:alert(1)</link></item>
<item><link>https://site.test/untitled</link></item>
<item><title>AT&amp;amp;T &lt;b&gt;grows&lt;/b&gt;</title><link>https://site.test/c?id=7&amp;utm_source=rss&amp;utm_medium=feed#top</link>
<description>&lt;p&gt;A &lt;a href="x"&gt;linked&lt;/a&gt; summary&lt;/p&gt;</description><pubDate>Wed, 23 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title>Full</title><link>https://site.test/full</link><content:encoded><![CDATA[<p>${words(100)}</p><p>${words(80)}</p>]]></content:encoded></item>
<item><title>Teaser</title><link>https://site.test/teaser</link><content:encoded><![CDATA[<p>${words(40)}</p>]]></content:encoded></item>
</channel></rss>`;
const items = await parseFeed(RSS, "https://site.test/feed", NOW).catch(() => []);
const find = (title: string) => items.find((i) => i.title === title)!;

test("fixes bad items", () => {
  assert.equal(find("No date").publishedAt.getTime(), NOW.getTime());
  assert.equal(find("Future").publishedAt.getTime(), NOW.getTime());
  assert.equal(find("Relative").publishedAt.toISOString(), "2026-12-23T10:00:00.000Z");
  assert.equal(find("Relative").url, "https://site.test/story");
});
test("skips items with no title, no link or a link that is not a web page", () => {
  assert.equal(items.length, 6);
  assert.equal(items.some((i) => ["No link", "Bad link", ""].includes(i.title)), false);
});
test("cleans titles, summaries and tracking codes", () => {
  const item = find("AT&T grows");
  assert.equal(item.url, "https://site.test/c?id=7");
  assert.equal(item.summary, "A linked summary");
});
test("keeps full text only when the feed carries 150 words or more", () => {
  assert.equal(find("Full").fullText!.split(/\s+/).length, 180);
  assert.ok(find("Full").fullText!.includes("\n\n"));
  assert.equal(find("Teaser").fullText, null);
});
test("limits the summary to 500 characters", async () => {
  const long = RSS.replace("Plain", "x".repeat(900));
  assert.equal((await parseFeed(long, "https://site.test/feed", NOW))[0].summary.length, 500);
});
test("reads Atom feeds", async () => {
  const atom = `<feed xmlns="http://www.w3.org/2005/Atom"><title>S</title><entry><title>Atom item</title><link rel="alternate" href="https://site.test/atom"/><updated>2026-12-23T09:00:00Z</updated><summary>Short</summary></entry></feed>`;
  const [item] = await parseFeed(atom, "https://site.test/feed", NOW);
  assert.deepEqual([item.title, item.url, item.summary, item.publishedAt.toISOString()], ["Atom item", "https://site.test/atom", "Short", "2026-12-23T09:00:00.000Z"]);
});
test("a page that is not a feed is an error", () => assert.rejects(parseFeed("<html><body>Blocked</body></html>", "https://site.test/feed", NOW)));
