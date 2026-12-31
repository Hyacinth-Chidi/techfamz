import { test } from "node:test";
import assert from "node:assert/strict";
import { pageNumbers, pageOf } from "./paging.ts";

const items = Array.from({ length: 37 }, (_, i) => i + 1);

test("gives the items of one page and says where they stand", () => {
  assert.deepEqual(pageOf(items, 2, 10), { items: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], page: 2, pages: 4, from: 11, to: 20, total: 37 });
});

test("the last page holds what is left", () => {
  const last = pageOf(items, 4, 10);
  assert.deepEqual([last.items.length, last.from, last.to], [7, 31, 37]);
});

test("a page that no longer exists becomes the last one, for example after a delete", () => {
  assert.equal(pageOf(items.slice(0, 30), 4, 10).page, 3);
  assert.equal(pageOf(items, 0, 10).page, 1);
  assert.equal(pageOf(items, Number.NaN, 10).page, 1);
});

test("an empty list is one empty page", () => {
  assert.deepEqual(pageOf([], 3, 10), { items: [], page: 1, pages: 1, from: 0, to: 0, total: 0 });
});

test("shows every number when there are few pages", () => {
  assert.deepEqual(pageNumbers(1, 1), [1]);
  assert.deepEqual(pageNumbers(3, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test("keeps the first, the last and the neighbours when there are many", () => {
  assert.deepEqual(pageNumbers(1, 20), [1, 2, 3, 4, 5, "gap", 20]);
  assert.deepEqual(pageNumbers(10, 20), [1, "gap", 9, 10, 11, "gap", 20]);
  assert.deepEqual(pageNumbers(20, 20), [1, "gap", 16, 17, 18, 19, 20]);
});

test("a gap always hides at least two pages", () => {
  for (let pages = 8; pages < 15; pages++) {
    for (let page = 1; page <= pages; page++) {
      const shown = pageNumbers(page, pages);
      assert.equal(shown.length, 7);
      shown.forEach((n, i) => {
        if (n === "gap") assert.ok((shown[i + 1] as number) - (shown[i - 1] as number) > 2, `${page} of ${pages}: ${shown}`);
      });
      assert.ok(shown.includes(page));
    }
  }
});
