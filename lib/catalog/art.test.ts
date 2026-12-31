import { test } from "node:test";
import assert from "node:assert/strict";
import { ART, artOf } from "./art.ts";

test("has ten illustrations with a name, each one drawing of the same size", () => {
  assert.equal(Object.keys(ART).length, 10);
  for (const [id, art] of Object.entries(ART)) {
    assert.ok(art.name.length > 1, id);
    assert.match(art.svg, /^<svg viewBox="0 0 240 184" aria-hidden="true" focusable="false">.+<\/svg>$/, id);
    assert.doesNotMatch(art.svg, /NaN|undefined/, id);
  }
});

test("an unknown name gives the first illustration", () => {
  assert.equal(artOf("mobile"), ART.mobile);
  assert.equal(artOf("nothing"), ART.custom);
  assert.equal(artOf("toString"), ART.custom);
});
