import { test } from "node:test";
import assert from "node:assert/strict";
import { extractArticle } from "./extract.ts";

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
test("an empty page gives empty text", () => assert.deepEqual(extractArticle(""), { title: "", text: "" }));
test("survives 100,000 nested tags", () => assert.doesNotThrow(() => extractArticle("<div>".repeat(100_000))));
