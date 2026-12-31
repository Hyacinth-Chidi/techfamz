import { test } from "node:test";
import assert from "node:assert/strict";
import { homeProducts } from "./home.ts";

const product = (slug: string, more: Partial<{ featured: boolean; shape: string; pictures: string[] }> = {}) => ({ slug, featured: true, shape: "phone", pictures: ["/products/a.webp"], ...more });
const names = (list: { slug: string }[]) => list.map((p) => p.slug);

test("two featured products with phone screens share one phone", () => {
  const home = homeProducts([product("a"), product("b"), product("c")]);
  assert.deepEqual([names(home.pair ?? []), names(home.large), names(home.rows)], [["a", "b"], [], ["c"]]);
});

test("a product that is not featured never takes the place of a featured one", () => {
  const home = homeProducts([product("plain", { featured: false }), product("a"), product("b")]);
  assert.deepEqual([names(home.pair ?? []), names(home.rows)], [["a", "b"], ["plain"]]);
});

test("without two phone screens the featured products stand under each other", () => {
  for (const second of [product("b", { shape: "wide" }), product("b", { pictures: [] })]) {
    const home = homeProducts([product("a"), second, product("c", { featured: false })]);
    assert.deepEqual([home.pair, names(home.large), names(home.rows)], [null, ["a", "b"], ["c"]]);
  }
});

test("when nothing is featured, the first product is shown large", () => {
  const home = homeProducts([product("a", { featured: false }), product("b", { featured: false })]);
  assert.deepEqual([home.pair, names(home.large), names(home.rows)], [null, ["a"], ["b"]]);
});

test("no products give nothing to show", () => {
  assert.deepEqual(homeProducts([]), { pair: null, large: [], rows: [] });
});
