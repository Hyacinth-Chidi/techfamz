import { test } from "node:test";
import assert from "node:assert/strict";
import { articleText, cleanArticleHtml, hideTables, showTables, wordCount } from "./clean-html.ts";

test("scripts, images, styles and javascript links are removed", () => {
  const out = cleanArticleHtml('<h1>T</h1><p style="x" onclick="y">Hi <a href="javascript:z">a</a></p><script>1</script><img src=x>');
  assert.ok(!/script|img|style|onclick|javascript|h1/.test(out));
  assert.ok(out.includes("<h2>T</h2>") && out.includes("Hi"));
});
test("keeps headings, lists, quotes, links and tables", () => {
  const html = '<h2>A</h2><p><strong>b</strong> <em>c</em> <a href="https://a.com/x">d</a></p><ul><li>e</li></ul><blockquote><p>f</p></blockquote><table><thead><tr><th>g</th><th>h</th></tr></thead><tbody><tr><td colspan="2">i</td></tr></tbody></table>';
  assert.equal(cleanArticleHtml(html), html);
});
test("turns look-alike tags into the allowed ones and drops empty paragraphs", () => {
  assert.equal(cleanArticleHtml("<p><b>a</b> <i>b</i></p><p> </p><p><br></p><h4>c</h4>"), "<p><strong>a</strong> <em>b</em></p><h3>c</h3>");
});
test("a link that is not a source loses its link but keeps its text", () => {
  assert.equal(cleanArticleHtml('<p><a href="https://a.com/x">in</a> <a href="https://evil.test/">out</a></p>', ["https://a.com/x"]), '<p><a href="https://a.com/x">in</a> out</p>');
});
test("accepts an answer written in Markdown", () => {
  const md = "## Heading\n\nA **bold** word and a [link](https://a.com/x).\nSame paragraph.\n\n- one\n- two\n\n| Model | Price |\n|---|---:|\n| Small | $1 |\n\n### Sub\n\nEnd with <angle> & sign.";
  assert.equal(
    cleanArticleHtml(md),
    '<h2>Heading</h2><p>A <strong>bold</strong> word and a <a href="https://a.com/x">link</a>. Same paragraph.</p><ul><li>one</li><li>two</li></ul><table><thead><tr><th>Model</th><th>Price</th></tr></thead><tbody><tr><td>Small</td><td>$1</td></tr></tbody></table><h3>Sub</h3><p>End with &lt;angle&gt; &amp; sign.</p>'
  );
});
test("reads an article as lines, with table cells apart", () => {
  const html = "<h2>A heading</h2><p>One &amp; two.</p><table><tr><th>M</th><th>P</th></tr><tr><td><p>S</p></td><td><p>$1</p></td></tr></table>";
  assert.equal(articleText(html), "A heading\nOne & two.\nM | P\nS | $1");
  assert.equal(wordCount("<p>one two</p><p>three</p>"), 3);
});
test("tables survive a rewrite untouched", () => {
  const html = "<p>a</p><table><tr><td>1</td></tr></table><p>b</p><table><tr><td>2</td></tr></table>";
  const hidden = hideTables(html);
  assert.equal(hidden.html, "<p>a</p><p>[[TABLE-1]]</p><p>b</p><p>[[TABLE-2]]</p>");
  assert.deepEqual(showTables(hidden.html, hidden.tables), { html, lost: 0 });
  assert.deepEqual(showTables("<p>new [[TABLE-1]]</p><p>b</p>", hidden.tables), {
    html: "<p>new </p><table><tr><td>1</td></tr></table><p>b</p><table><tr><td>2</td></tr></table>",
    lost: 1,
  });
});
