import { test } from "node:test";
import assert from "node:assert/strict";
import { splitAtLines } from "./card-image.ts";

const letters = (text: string, top: number, height = 20) => [...text].map((letter) => ({ text: letter, top, height }));

test("a word on one line is drawn in one piece", () => {
  assert.deepEqual(splitAtLines(letters("Lagos", 10)), [[0, 1, 2, 3, 4]]);
});

test("a word broken at its hyphen is drawn in two pieces", () => {
  assert.deepEqual(splitAtLines([...letters("Ade-", 10), ...letters("Obi", 34)]), [[0, 1, 2, 3], [4, 5, 6]]);
});

test("a letter from another font stays with its word, although it stands a little higher", () => {
  const word = [...letters("Ch", 10), { text: "ị", top: 7, height: 26 }, ...letters("ma", 10)];
  assert.deepEqual(splitAtLines(word), [[0, 1, 2, 3, 4]]);
});

test("no letters, no pieces", () => {
  assert.deepEqual(splitAtLines([]), []);
});
