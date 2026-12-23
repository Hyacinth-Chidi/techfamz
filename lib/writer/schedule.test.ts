import { test } from "node:test";
import assert from "node:assert/strict";
import { dueSlot, latestSlot, nextSession, sessionLabel, localDay } from "./schedule.ts";

// Times are in Africa/Lagos, one hour ahead of UTC
const base = { timeZone: "Africa/Lagos", hours: [7, 13, 18], enabledAt: new Date("2026-12-20T00:00Z"), doneSlots: [] as string[] };

test("afternoon is due", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T12:05Z") }), "2026-12-23#13"));
test("not twice", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T12:05Z"), doneSlots: ["2026-12-23#13"] }), null));
test("only the newest missed session runs", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T17:30Z") }), "2026-12-23#18"));
test("a missed evening can still run after midnight", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-24T01:00Z") }), "2026-12-23#18"));
test("switching on does not start an old session", () =>
  assert.equal(dueSlot({ ...base, enabledAt: new Date("2026-12-23T14:00Z"), now: new Date("2026-12-23T14:05Z") }), null));
test("moving a session by an hour does not run it again", () =>
  assert.equal(dueSlot({ ...base, hours: [7, 14, 18], now: new Date("2026-12-23T13:05Z"), doneSlots: ["2026-12-23#13"] }), null));
test("a repeated hour runs once when clocks go back", () => {
  const london = { ...base, timeZone: "Europe/London", hours: [1], enabledAt: new Date("2026-10-01T00:00Z") };
  assert.equal(dueSlot({ ...london, now: new Date("2026-10-25T00:30Z") }), "2026-10-25#1");
  assert.equal(dueSlot({ ...london, now: new Date("2026-10-25T01:30Z"), doneSlots: ["2026-10-25#1"] }), null);
});
test("a skipped hour still runs when clocks go forward", () => {
  // In London, 1:00 on 28 March 2027 does not exist: the clock goes from 0:59 to 2:00
  const london = { ...base, timeZone: "Europe/London", hours: [1] };
  assert.equal(dueSlot({ ...london, now: new Date("2027-03-28T01:05Z") }), "2027-03-28#1");
});
test("hours in any order, and midnight, work", () => {
  assert.equal(latestSlot(new Date("2026-12-23T12:05Z"), "Africa/Lagos", [18, 7, 13]), "2026-12-23#13");
  assert.equal(latestSlot(new Date("2026-12-22T23:10Z"), "Africa/Lagos", [0, 12]), "2026-12-23#0");
});
test("the day before is right across a month and a year", () =>
  assert.equal(latestSlot(new Date("2027-01-01T03:00Z"), "Africa/Lagos", [7, 18]), "2026-12-31#18"));
test("no sessions means nothing is due", () => assert.equal(dueSlot({ ...base, hours: [], now: new Date("2026-12-23T12:05Z") }), null));
test("the next session is today's, or tomorrow's first", () => {
  assert.deepEqual(nextSession(new Date("2026-12-23T10:00Z"), "Africa/Lagos", [7, 13, 18]), { hour: 13, label: "Afternoon" });
  assert.deepEqual(nextSession(new Date("2026-12-23T20:00Z"), "Africa/Lagos", [7, 13, 18]), { hour: 7, label: "Morning" });
});
test("labels follow the hour", () =>
  assert.deepEqual([0, 11, 12, 16, 17, 23].map(sessionLabel), ["Morning", "Morning", "Afternoon", "Afternoon", "Evening", "Evening"]));
test("localDay follows the owner's time zone", () => {
  const at = new Date("2026-12-23T23:30:00Z");
  assert.deepEqual([localDay(at, "UTC"), localDay(at, "Africa/Lagos")], ["2026-12-23", "2026-12-24"]);
});
