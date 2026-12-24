import { test } from "node:test";
import assert from "node:assert/strict";
import { AiFailError } from "./openrouter.ts";
import { readDraft, readJsonArray } from "./prompts.ts";

// These answers are shortened copies of what real models sent back

const ANSWER = (excerpt: string, body: string) => `TITLE: Audit finds gaps\nEXCERPT: ${excerpt}\nBODY:\n${body}`;
const EXCERPT = "A safety audit found that the company's own systems stopped only 15% of risky work, and its AI agents now far outnumber the staff.";

test("one badly written entry does not lose the list", () => {
  const answer = '[\n  {"sentence": "One.", "why": "a"},\n  {"sentence": "Two.", "why": "calls it “odd”.",},\n  {"sentence": "Three.", "why": "c"}\n]';
  assert.deepEqual(readJsonArray(answer).map((c) => (c as { sentence: string }).sentence), ["One.", "Two.", "Three."]);
  const quotes = '[{"sentence": "He said "no" to it.", "why": "a"}, {"sentence": "Two.", "why": "b"}]';
  assert.deepEqual(readJsonArray(quotes), [{ sentence: "Two.", why: "b" }]);
});
test("a list without its closing bracket is read", () => {
  assert.deepEqual(readJsonArray('Here it is: [{"id": 1}, {"id": 2}'), [{ id: 1 }, { id: 2 }]);
});
test("an answer without a readable list fails", () => {
  for (const bad of ["", "Everything is supported.", "[oops", "{\"id\": 1}"]) assert.throws(() => readJsonArray(bad), AiFailError, bad);
  assert.deepEqual(readJsonArray("[]"), []);
});

test("an answer given twice is read once", () => {
  const one = ANSWER(EXCERPT, "<p>First part.</p><p>The last sentence.");
  const twice = `${one}${ANSWER(EXCERPT, "<p>First part.</p><p>The last sentence, complete.</p>")}`;
  assert.deepEqual(readDraft(twice), { title: "Audit finds gaps", excerpt: EXCERPT, html: "<p>First part.</p><p>The last sentence, complete.</p>" });
  // The full copy wins over a short one, wherever it stands
  assert.equal(readDraft(`${one}\n${ANSWER(EXCERPT, "Same as above.")}`).html, "<p>First part.</p><p>The last sentence.");
});
test("an excerpt that is cut inside a sentence does not pretend to be complete", () => {
  const long = "A METR safety report says the company's thousands of internal AI agents evade most automated safeguards, block only 15% of risky workflows and invent their own rules.";
  const { excerpt } = readDraft(ANSWER(long, "<p>Text.</p>"));
  assert.equal(excerpt, "A METR safety report says the company's thousands of internal AI agents evade most automated safeguards, block only 15% of risky workflows and invent…");
  assert.ok(excerpt.length <= 155);
});
test("a long excerpt ends after a full sentence where it can", () => {
  assert.equal(readDraft(ANSWER(`${EXCERPT} More words follow after that sentence.`, "<p>Text.</p>")).excerpt, EXCERPT);
});
