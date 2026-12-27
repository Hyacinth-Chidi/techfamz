import { test } from "node:test";
import assert from "node:assert/strict";
import { stepsAround, stepNumber, stepWords } from "./steps.ts";

const look = (step: string) => stepsAround(step).map((s) => `${s.name}: ${s.state}`);

test("the step being done stands between the one before and the one after", () => {
  assert.deepEqual(look("write"), ["Research: done", "Write: now", "Humanize: next"]);
});

test("the first step has two steps to come", () => {
  assert.deepEqual(look("collect"), ["Collect: now", "Choose: next", "Research: next"]);
});

test("the last step has two finished steps before it", () => {
  assert.deepEqual(look("save"), ["Humanize: done", "Check: done", "Save: now"]);
});

test("a step that is not known counts as the first", () => {
  assert.deepEqual(look("something else"), look("collect"));
  assert.equal(stepNumber("something else"), "step 1 of 7");
});

test("a step has a sentence and a number", () => {
  assert.equal(stepWords("write"), "Writing the article");
  assert.equal(stepNumber("write"), "step 4 of 7");
});
