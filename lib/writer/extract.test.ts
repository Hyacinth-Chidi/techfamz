import { test } from "node:test";
import assert from "node:assert/strict";
import { extractArticle, plainText } from "./extract.ts";

const filler = "This sentence is here to give the paragraph a normal length, as a real news story would have. ".repeat(3);
const PAGE = `<!doctype html><html><head><title>Real headline | Site</title><meta property="og:title" content="Real headline">
<script>alert("hi")</script></head><body>
<nav><ul><li>A long navigation entry that is well over forty characters</li></ul></nav>
<main><article><h1>Real headline</h1><p>First paragraph. ${filler}</p><h2>A subheading</h2><p>Second &amp; middle. ${filler}</p>
<aside><p>Related stories you might want to read next on our site</p></aside><p>Third paragraph. ${filler}</p>
<ul><li><a href="/a">Subscribe to our newsletter for more stories like this one</a></li></ul></article></main>
<footer><p>Cookie settings and other things nobody reads at all</p></footer></body></html>`;

test("keeps the article and drops the rest", () => {
  const { title, text } = extractArticle(PAGE);
  assert.equal(title, "Real headline");
  assert.ok(text.includes("First paragraph") && text.includes("A subheading") && text.includes("Third paragraph"));
  assert.ok(text.includes("Second & middle"));
  assert.ok(!/Subscribe|Related stories|Cookie|navigation|alert\(/.test(text));
});
test("gives the links of the article, not those around it", () => {
  const page = `<nav><a href="/menu">Menu</a></nav><article><p>The company <a href="https://maker.test/news">said so</a> today. ${filler}</p><p>${filler}</p>
<p><a href="https://ads.test/buy">Buy this now, it is a very good offer</a></p></article><footer><p><a href="https://foot.test/x">Imprint</a> and more text ${filler}</p></footer>`;
  assert.deepEqual(extractArticle(page).links, ["https://maker.test/news"]);
});
test("uses the page title when there is no social title", () => {
  assert.equal(extractArticle("<title>Plain title</title><p>x</p>").title, "Plain title");
});
test("picks the longest article on a page with several", () => {
  const page = `<article><p>Short teaser for some other story on this site.</p></article><article><p>Main story. ${filler.repeat(3)}</p></article>`;
  const { text } = extractArticle(page);
  assert.ok(text.includes("Main story") && !text.includes("teaser"));
});
test("reads a page that has no article tag", () => {
  assert.ok(extractArticle(`<div><p>Only a paragraph. ${filler}</p></div>`).text.includes("Only a paragraph"));
});
test("an empty page gives empty text", () => assert.deepEqual(extractArticle(""), { title: "", text: "", links: [] }));
test("a page with endless nesting cannot keep the server busy", () => {
  const start = performance.now();
  const { text } = extractArticle("<p>Written before the nesting starts.</p>" + "<div>".repeat(400_000));
  plainText("<b>".repeat(400_000));
  assert.ok(performance.now() - start < 4000); // it was 8 seconds or more
  assert.ok(text.includes("before the nesting"));
});
test("a page with 30,000 articles cannot keep the server busy", () => {
  const start = performance.now();
  extractArticle("<article><p>A paragraph with enough words to be kept.</p></article>".repeat(30_000));
  assert.ok(performance.now() - start < 4000); // it was 8 seconds or more
});

const PRICES = `<article><p>Prices for the new models. ${filler.repeat(3)}</p>
<table><thead><tr><th>Model</th><th>Price</th><th>Speed</th></tr></thead>
<tbody><tr><td>Small</td><td>$0.10</td><td>120 tokens/s</td></tr><tr><td><p>Large</p></td><td><p>$2.50</p><p>per million</p></td><td><p></p></td></tr></tbody></table>
<table><tr><td><a href="/1">Share on X</a></td><td><a href="/2">Share by email</a></td></tr></table></article>`;

test("keeps a table's rows together, with short cells and empty cells", () => {
  const { text } = extractArticle(PRICES);
  assert.ok(text.includes("Model | Price | Speed\nSmall | $0.10 | 120 tokens/s\nLarge | $2.50 per million |"), text.slice(-200));
});
test("drops a table that only holds links", () => assert.ok(!extractArticle(PRICES).text.includes("Share")));
