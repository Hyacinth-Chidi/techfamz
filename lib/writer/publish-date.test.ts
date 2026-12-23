import { test } from "node:test";
import assert from "node:assert/strict";
import { firstPublishDate } from "./publish-date.ts";

const NOW = new Date("2026-12-25T10:00:00Z");
const EARLIER = new Date("2026-12-23T10:00:00Z");

test("a writer draft gets today's date the first time only", () => {
  assert.equal(firstPublishDate({ willPublish: true, run: { firstPublishedAt: null }, now: NOW }), NOW);
  assert.equal(firstPublishDate({ willPublish: true, run: { firstPublishedAt: EARLIER }, now: NOW }), null);
  assert.equal(firstPublishDate({ willPublish: false, run: { firstPublishedAt: null }, now: NOW }), null);
});
test("a post written by hand is never changed", () => assert.equal(firstPublishDate({ willPublish: true, run: null, now: NOW }), null));
