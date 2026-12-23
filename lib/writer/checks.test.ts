import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { aiHabits, copiedPhrases, foreignLinks, isAbout, overLimit, sameStory, unsupportedNumbers, unsupportedQuotes } from "./checks.ts";

const W12 = "the ministry said the new bridge would open to traffic before summer";
const OLD_POST = readFileSync(new URL("./fixtures/old-post.txt", import.meta.url), "utf8");
const SAMPLE_A = `Google will spend about $1 million to give African creators access to its AI tools. The programme, run with Idris Elba and supported by the Elba Hope Foundation, aims to reach 100,000 people in Nigeria, South Africa, Ghana, Kenya and Sierra Leone. That works out at around $10 each.
Google has not said how it will measure success, or what happens when the money runs out.`;
const SAMPLE_B = `If you make films or write in Nigeria, Ghana, Kenya, South Africa or Sierra Leone, Google may soon cover some of your AI tools. It's putting about $1 million into a programme with the actor Idris Elba, and it wants to reach 100,000 creators.
Do the maths and that's about $10 a person, so don't expect a film grant. You'd get access to Gemini and other creative tools. For how long? Google hasn't said.`;

test("finds 12 copied words, allows 11, ignores quotes", () => {
  assert.equal(copiedPhrases("Before. " + W12 + " after.", [W12]).length, 1);
  assert.equal(copiedPhrases(W12.split(" ").slice(0, 11).join(" "), [W12]).length, 0);
  assert.equal(copiedPhrases(`She said "${W12}".`, [W12]).length, 0);
});
test("copying is found despite new punctuation and capitals, and reported once", () => {
  const source = `${W12} if the weather holds and money arrives on time`;
  const copy = "The Ministry said: the new bridge would open to traffic, before summer, if the weather holds";
  assert.deepEqual(copiedPhrases(copy, [source, source]), ["the ministry said the new bridge would open to traffic before summer if the weather holds"]);
});
test("words on both sides of a quote are not joined", () => {
  assert.deepEqual(copiedPhrases('the ministry said the new bridge "really" would open to traffic before summer', [W12]), []);
});

test("numbers match across formats", () => {
  assert.deepEqual(unsupportedNumbers("About $1 million for 100,000 people, or $10 each", ["$1m for 100000 people"]), ["$10"]);
});
test("numbers match words, percent signs and other currencies", () => {
  assert.deepEqual(unsupportedNumbers("12 teams, 3 cities, 40% and 2.5 billion naira in 2026", ["twelve teams in three cities, 40 percent, ₦2.5bn, 2026"]), []);
  assert.deepEqual(unsupportedNumbers("It grew 45% to 1.3 billion, up from 13", ["It grew 54% to 1.3bn"]), ["45%", "13"]);
});
test("a bigger number is not supported by its digits alone", () => {
  assert.deepEqual(unsupportedNumbers("It cost 5 million and version 5.4 took 5 days", ["It took 5 days"]), ["5 million", "5.4"]);
});
test("numbers in names and list markers are left alone", () => {
  assert.deepEqual(unsupportedNumbers("GPT-5 and H100 chips, INTELLECT-4", ["nothing here"]), []);
});
test("numbers in table cells are checked too", () => {
  assert.deepEqual(unsupportedNumbers("Model | Price\nSmall | $0.10\nLarge | $9", ["Small | $0.10\nLarge | $2.50"]), ["$9"]);
});

test("an invented quote is caught, curly quotes are equal", () => {
  assert.deepEqual(unsupportedQuotes("“Talent is everywhere” and “we will win big”", ['"Talent is everywhere"']), ["we will win big"]);
});
test("quotes with cuts and final punctuation still match", () => {
  const source = "Our plan is simple, she said, and it will work because people want it.";
  assert.deepEqual(unsupportedQuotes('"Our plan is simple," she said. "It will work [...] people want it."', [source]), []);
});
test("a single quoted word is not a quote", () => assert.deepEqual(unsupportedQuotes('the so-called "agents"', ["x"]), []));

test("links to anything but the sources are found", () => {
  const html = '<p><a href="https://a.com/story/?utm_source=x#top">a</a> <a href="https://evil.test/">b</a> <a href="/blog">c</a></p>';
  assert.deepEqual(foreignLinks(html, ["https://a.com/story"]), ["https://evil.test/", "/blog"]);
});

test("the owner's old post is over the limit, the chosen voices are not", () => {
  assert.ok(overLimit(aiHabits(OLD_POST)).length >= 3, JSON.stringify(aiHabits(OLD_POST)));
  assert.deepEqual(overLimit(aiHabits(SAMPLE_A)), []);
  assert.deepEqual(overLimit(aiHabits(SAMPLE_B)), []);
});
test("counts each habit", () => {
  const h = aiHabits(`In today's fast-paced world, tools matter — a lot — to everyone.
It is not only a tool but also a revolution. This isn't just a phone, it's a camera.
It is fast, simple, and powerful. We visited Lagos, Accra, Nairobi and Kigali.
This is a game-changer that could unlock seamless growth.
Final thoughts
Only time will tell.`);
  assert.equal(h.emDashes, 2);
  assert.equal(h.notXButY, 2);
  assert.equal(h.listsOfThree, 1);
  assert.equal(h.sceneSetting, 1);
  assert.equal(h.signOffs, 2);
  assert.deepEqual(h.stockPhrases, ["game-changer", "fast-paced", "seamless"]);
});
test("finds the habits hidden in the owner's old post", () => {
  assert.equal(aiHabits("The biggest challenge isn't talent—it's opportunity.").notXButY, 1);
  assert.deepEqual(aiHabits("It's also worth noting that this represents another milestone.").stockPhrases, ["it's also worth noting", "represents another milestone"]);
  assert.equal(aiHabits("Sales rose. Ultimately, success will depend on many things.").signOffs, 1);
});
test("ordinary writing is not mistaken for a habit", () => {
  const h = aiHabits(`In a blog post on Tuesday, the company said the update is not ready. The phone does not have a charger, but the box has a cable.
"It is a game-changer — truly," said the minister. Sales rose 3% in the world's largest market.
Model | Price | Speed
Small, light, and cheap | $1 | 20`);
  assert.deepEqual({ ...h, words: 0, sentences: 0 }, { emDashes: 0, notXButY: 0, signOffs: 0, listsOfThree: 0, sceneSetting: 0, stockPhrases: [], words: 0, sentences: 0 });
});

test("the same story is recognised under another headline", () => {
  assert.ok(sameStory("Google signs quantum computer deal with MIT", "MIT and Google sign first on-premises quantum computer deal"));
  assert.ok(!sameStory("Google signs quantum computer deal with MIT", "Google releases a new Gemini model for phones"));
  assert.ok(!sameStory("UN chief warns on climate", "UN chief warns on Sudan"));
  assert.ok(sameStory("UN chief warns on climate", "UN chief warns world leaders on climate in new speech"));
});
test("a page must be about the story to count as a source", () => {
  assert.ok(isAbout("Google signs quantum computer deal with MIT", "Google and MIT announced a deal to place a quantum computer on campus."));
  assert.ok(!isAbout("Google signs quantum computer deal with MIT", "Subscribe to read this article and support our journalism from Google News."));
});
