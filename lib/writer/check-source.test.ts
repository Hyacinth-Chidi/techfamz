import { test } from "node:test";
import assert from "node:assert/strict";
import { combineChecks, mainSite } from "./check-source.ts";

test("the main site is where most of a feed's stories are", () => {
  assert.equal(mainSite(["https://www.bbc.com/a", "https://bbc.com/b", "https://youtu.be/x"]), "bbc.com");
  assert.equal(mainSite(["https://only.test/a"]), "only.test");
});
test("a feed that links to many websites has no main site", () => {
  assert.equal(mainSite(["https://a.test/1", "https://b.test/1", "https://c.test/1", "https://a.test/2", "https://d.test/1"]), null);
  assert.equal(mainSite([]), null);
});

test("a website is judged under both its names, with and without www", () => {
  const down = { ok: false as const, error: "could not be read" };
  const forbidden = { ok: false as const, error: "asks robots not to open", forbidden: true };
  assert.deepEqual(combineChecks([down, { ok: true, rules: ["No AI"] }]), { ok: true, rules: ["No AI"] });
  assert.deepEqual(combineChecks([{ ok: true, rules: ["No AI"] }, { ok: true, rules: ["No AI", "No scraping"] }]), { ok: true, rules: ["No AI", "No scraping"] });
  assert.equal(combineChecks([{ ok: true, rules: [] }, forbidden]), forbidden);
  assert.equal(combineChecks([down, down]), down);
});
