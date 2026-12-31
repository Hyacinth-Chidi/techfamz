import { test } from "node:test";
import assert from "node:assert/strict";
import { dayChart, lastDays } from "./daily-views.ts";

const LAGOS = "Africa/Lagos";
const rows = [
  { postId: "a", day: "2026-12-30", views: 5 },
  { postId: "b", day: "2026-12-30", views: 2 },
  { postId: "a", day: "2026-12-31", views: 1 },
  { postId: "a", day: "2026-12-01", views: 90 },
];

test("counts the days back from today, oldest first", () => {
  assert.deepEqual(lastDays(new Date("2027-01-02T12:00:00Z"), LAGOS, 4), ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
});

test("a day starts at midnight in Lagos, one hour before midnight UTC", () => {
  assert.deepEqual(lastDays(new Date("2026-12-31T22:59:00Z"), LAGOS, 1), ["2026-12-31"]);
  assert.deepEqual(lastDays(new Date("2026-12-31T23:00:00Z"), LAGOS, 1), ["2027-01-01"]);
});

test("adds the views of all posts for each day, and a day without views is zero", () => {
  const chart = dayChart(rows, ["2026-12-29", "2026-12-30", "2026-12-31"]);
  assert.deepEqual(chart.map((d) => d.value), [0, 7, 1]);
});

test("names the days in full and in short", () => {
  const [day] = dayChart(rows, ["2026-12-31"]);
  assert.equal(day.fullLabel, "Thursday 31 December");
  assert.equal(day.label, "31 Dec");
});
