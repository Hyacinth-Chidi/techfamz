import { test } from "node:test";
import assert from "node:assert/strict";
import { missingText, visibleText } from "./visible-text.ts";

test("words split by inline tags stay one sentence", () => {
  assert.deepEqual(visibleText("<h1>One <span>Identity</span>. <em>Verified</em></h1><p>Free&nbsp;for all &amp; more</p>"), ["One Identity. Verified", "Free for all & more"]);
});

test("a line break and neighbouring links are not glued together", () => {
  assert.deepEqual(visibleText("<h1>Engineering the Future<br/>of African Technology</h1>"), ["Engineering the Future of African Technology"]);
  assert.deepEqual(visibleText("<nav><a href='/a'>About</a><a href='/b'>Blog</a></nav>"), ["About", "Blog"]);
});

test("nothing that is not text on the page is read", () => {
  const html = "<head><title>T</title></head><body><script>var a='x'</script><style>.a{}</style><!-- c --><template><p>later</p></template><div hidden><p>no</p></div><p>Yes</p></body>";
  assert.deepEqual(visibleText(html), ["Yes"]);
});

test("streamed content that React moves into place is read, although its wrapper is hidden", () => {
  assert.deepEqual(visibleText('<div hidden id="S:0"><p>Article text</p></div>'), ["Article text"]);
});

test("pictures count with their alternative text only when they are asked for", () => {
  assert.deepEqual(visibleText('<p>A</p><img alt="Cover">'), ["A"]);
});

test("missing text is found whatever the order, the spaces or the letter case", () => {
  assert.deepEqual(missingText(["Our Mission", "One  two three"], ["one two THREE", "our mission"]), []);
  assert.deepEqual(missingText(["We build things for Africa"], ["We build for Africa"]), ["We build things for Africa"]);
});

test("a sentence that is now part of a longer block, or cut into several blocks, is not missing", () => {
  assert.deepEqual(missingText(["Read more"], ["Read more about us"]), []);
  assert.deepEqual(missingText(["Verified developers across Africa"], ["Verified developers", "across Africa"]), []);
});

test("a text that stood on the page twice and now once is reported once", () => {
  assert.deepEqual(missingText(["Claim Your TID", "Claim Your TID"], ["Claim Your TID"]), ["Claim Your TID"]);
});
