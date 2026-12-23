import { test } from "node:test";
import assert from "node:assert/strict";
import { humanizePost, protect, restore } from "./humanize-post.ts";
import { AiWaitError, type Ai } from "./openrouter.ts";

const REPORT = '<a target="_blank" rel="noopener noreferrer" class="text-accent" href="https://example.com/report?a=1&amp;b=2">';
const IMAGE = '<img class="my-6" src="https://res.cloudinary.com/demo/chart.jpg" alt="A chart: 3 > 2">'.replace("> 2", "&gt; 2");
const TABLE = '<table style="min-width: 50px"><tbody><tr><th colspan="1"><p>Plan</p></th></tr><tr><td><p><a href="https://plans.test">Pro, $40</a></p></td></tr></tbody></table>';
const CODE = '<pre><code class="language-js">fetch("https://api.test/v1")</code></pre>';
const BUTTON = '<a data-custom-button="" href="https://buy.test" style="\n  color: #fff;\n">Buy now</a>';
const VIDEO = '<div data-youtube-video=""><iframe src="https://www.youtube.com/embed/abc" width="640"></iframe></div>';
const POST =
  `<p>In the fast-moving world of tech, this is not only a tool — it is a revolution — and it costs $25 for 3 users, says ${REPORT}the report</a>.</p>` +
  `${IMAGE}<h2>What it costs</h2>${TABLE}<h3>How to call it</h3>${CODE}` +
  `<p style="text-align: center">Ready? ${BUTTON} or read https://docs.test/start first.</p>${VIDEO}<h2>Final thoughts</h2><p>Ms Okoro said “it saves us hours” in 2025.</p>`;

const markers = (html: string) => html.match(/\[\[KEEP-\d+\]\]/g) ?? [];

/** Answers with the given texts in turn, and remembers what it was asked. */
function fakeAi(...answers: ((user: string) => string)[]) {
  const asked: { system: string; user: string }[] = [];
  const ai: Ai = {
    async complete({ system, user }) {
      const answer = answers[Math.min(asked.length, answers.length - 1)];
      asked.push({ system, user });
      return { text: answer(user), model: "test/model", costUsd: 0 };
    },
    async search() {
      throw new Error("Humanize never searches");
    },
  };
  return { ai, asked };
}

const body = (user: string) => user.slice(user.indexOf("ARTICLE:\n") + 9);
/** What a good model does: new words around the same markers, facts and headings. */
const rewrite = (user: string) =>
  body(user)
    .replace("In the fast-moving world of tech, this is not only a tool — it is a revolution — and it costs", "The tool costs")
    .replace("Final thoughts", "What users say")
    .replace("What it costs", "Prices");
const humanize = (ai: Ai, html = POST) => humanizePost({ title: "A new tool", html, guide: "GUIDE TEXT", ai });

test("images, videos, tables, code, buttons and link addresses survive", () => {
  const { html, kept } = protect(POST);
  assert.ok(!/<img|<iframe|<table|<pre|data-custom-button|https:\/\//.test(html), html);
  assert.equal(kept.length, 7);
  assert.ok(html.includes("the report</a>"), "the words of a link can still be rewritten");
  assert.equal(restore(html, kept), POST);
});

test("a missing, repeated or invented piece is refused", () => {
  const p = protect(POST);
  for (const marker of markers(p.html)) assert.equal(restore(p.html.replace(marker, ""), p.kept), null, marker);
  assert.equal(restore(`${p.html}<p>[[KEEP-2]]</p>`, p.kept), null);
  assert.equal(restore(`${p.html}<p>[[KEEP-99]]</p>`, p.kept), null);
});

test("a link whose marker became ordinary text is refused", () => {
  const p = protect(`<p>Read ${REPORT}the report</a>.</p>`);
  assert.equal(restore("<p>Read the report [[KEEP-1]].</p>", p.kept), null);
});

test("an image that ended up inside a sentence goes after that paragraph", () => {
  const p = protect(`<p>One.</p>${IMAGE}<p>Two.</p>`);
  assert.equal(restore("<p>One [[KEEP-1]] more.</p><p>Two.</p>", p.kept), `<p>One  more.</p>${IMAGE}<p>Two.</p>`);
});

test("the list of sources under a writer's article is not rewritten", () => {
  const sources = '<h2>Sources</h2><ul><li><p><a href="https://un.org/a">UN chief asks for peace</a> (un.org)</p></li></ul>';
  const { html, kept } = protect(`<p>Text.</p>${sources}`);
  assert.equal(html, "<p>Text.</p><p>[[KEEP-1]]</p>");
  assert.deepEqual(kept, [sources]);
});

test("rewrites the text, keeps everything else, and counts the habits before and after", async () => {
  const { ai, asked } = fakeAi(rewrite);
  const result = await humanize(ai);
  assert.match(result.html, /^<p>The tool costs \$25 for 3 users, says <a target="_blank"/);
  for (const piece of [`${REPORT}the report</a>`, IMAGE, TABLE, CODE, BUTTON, VIDEO, "https://docs.test/start", "“it saves us hours”"]) assert.ok(result.html.includes(piece), piece);
  assert.ok(result.html.includes('<p style="text-align:center">'), "centred text stays centred");
  assert.ok(result.html.includes("<h2>What users say</h2>"));
  assert.deepEqual([result.before.emDashes, result.after.emDashes], [2, 0]);
  assert.deepEqual([result.before.signOffs, result.after.signOffs], [1, 0]);
  assert.deepEqual(result.missing, []);
  assert.equal(asked.length, 1);
  assert.ok(asked[0].system.includes("GUIDE TEXT"));
  assert.ok(!asked[0].user.includes("cloudinary"));
});

test("refuses a result with new numbers", async () => {
  await assert.rejects(humanize(fakeAi((u) => rewrite(u).replace("$25", "$29")).ai), /changed a fact.*\$29/);
});

test("refuses a quote nobody said", async () => {
  await assert.rejects(humanize(fakeAi((u) => rewrite(u).replace("it saves us hours", "it changed our whole company")).ai), /changed a fact.*it changed our whole company/);
});

test("refuses a result with different headings", async () => {
  for (const change of [
    (html: string) => html.replace("<h2>Final thoughts</h2>", ""),
    (html: string) => html.replace("<h3>How to call it</h3>", "<h2>How to call it</h2>"),
    (html: string) => `${html}<h2>One more thing</h2><p>Bye.</p>`,
  ]) {
    await assert.rejects(humanize(fakeAi((u) => change(body(u))).ai), /headings/);
  }
});

test("refuses a result that leaves most of the text out", async () => {
  const long = `<p>${"The city runs electric buses on busy roads and people like them. ".repeat(30)}</p>`;
  await assert.rejects(humanize(fakeAi(() => "<p>The city runs electric buses.</p>").ai, long), /left out/);
});

test("tells the owner which numbers are gone", async () => {
  const result = await humanize(fakeAi((u) => rewrite(u).replace(" for 3 users", "")).ai);
  assert.deepEqual(result.missing, ["3"]);
});

test("asks once more, with the reason, before giving up", async () => {
  const { ai, asked } = fakeAi((u) => rewrite(u).replace("[[KEEP-2]]", ""), rewrite);
  const result = await humanize(ai);
  assert.ok(result.html.includes(IMAGE));
  assert.equal(asked.length, 2);
  assert.match(asked[1].user, /\[\[KEEP-2\]\]/);
  assert.match(asked[1].user, /last answer/i);

  const stubborn = fakeAi((u) => rewrite(u).replace("[[KEEP-2]]", ""));
  await assert.rejects(humanize(stubborn.ai), /image, table or link/);
  assert.equal(stubborn.asked.length, 2);
});

test("does not ask again when OpenRouter has to rest", async () => {
  let calls = 0;
  const ai = { ...fakeAi(rewrite).ai, complete: async () => (calls++, Promise.reject(new AiWaitError("limit reached"))) };
  await assert.rejects(humanize(ai), AiWaitError);
  assert.equal(calls, 1);
});

test("reads answers with a code fence, a greeting or Markdown", async () => {
  const html = `<p>It costs $25, says ${REPORT}the report</a>.</p><h2>Why</h2><p>It is fast.</p>`;
  for (const answer of [
    (u: string) => `\`\`\`html\n${body(u)}\n\`\`\``,
    (u: string) => `Here is the article:\n\n${body(u)}`,
    () => "It costs $25, says [the report]([[KEEP-1]]).\n\n## Why\n\nIt is fast.",
  ]) {
    assert.equal((await humanize(fakeAi(answer).ai, html)).html, html);
  }
});

test("scripts and links the AI adds are removed", async () => {
  const html = "<p>The city runs electric buses on busy roads.</p>";
  const result = await humanize(fakeAi(() => '<p onclick="x()">The city runs <a href="https://spam.test">electric buses</a> on busy roads.<script>x()</script></p>').ai, html);
  assert.equal(result.html, html);
});

test("formatting that the blog shows is kept", async () => {
  const html = "<h1>Big</h1><p>One<br>two <u>three</u> <s>four</s> <mark>five</mark></p><h4>Small</h4><p>End of it.</p>";
  const seen = await humanize(fakeAi(body).ai, html);
  assert.equal(seen.html.replaceAll("<br />", "<br>"), html);
});
