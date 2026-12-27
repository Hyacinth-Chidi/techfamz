import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { msUntilNextCheck, startClock } from "./clock.ts";

const MINUTE = 60_000;
/** Lets waiting promises finish between two moves of the clock. */
const settle = () => new Promise<void>((resolve) => setImmediate(resolve));
const at = (t: TestContext, iso: string) => t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: new Date(iso) });

test("the next check is two minutes past the hour, so a session starts close to its time", () => {
  assert.equal(msUntilNextCheck(new Date("2026-12-28T05:30:00Z")), 32 * MINUTE);
  assert.equal(msUntilNextCheck(new Date("2026-12-28T06:00:00Z")), 2 * MINUTE);
  assert.equal(msUntilNextCheck(new Date("2026-12-28T06:02:00Z")), 60 * MINUTE);
});
test("checks once after the server starts, then every hour", async (t) => {
  at(t, "2026-12-28T05:30:00Z");
  const checks: string[] = [];
  startClock(async () => void checks.push(new Date().toISOString().slice(11, 16)));
  assert.equal(checks.length, 0, "the server starts first");
  for (let i = 0; i < 100; i++) {
    t.mock.timers.tick(MINUTE);
    await settle();
  }
  assert.deepEqual(checks, ["05:31", "06:02", "07:02"]);
});
test("a check that fails does not stop the next one", async (t) => {
  at(t, "2026-12-28T05:30:00Z");
  const logged = t.mock.method(console, "error", () => {});
  let checks = 0;
  startClock(async () => {
    checks++;
    throw new Error("the database is away");
  });
  for (let i = 0; i < 40; i++) {
    t.mock.timers.tick(MINUTE);
    await settle();
  }
  assert.deepEqual([checks, logged.mock.callCount()], [2, 2]);
});
test("a check that takes long is never doubled", async (t) => {
  at(t, "2026-12-28T05:30:00Z");
  let checks = 0;
  startClock(() => {
    checks++;
    return new Promise(() => {});
  });
  for (let i = 0; i < 200; i++) {
    t.mock.timers.tick(MINUTE);
    await settle();
  }
  assert.equal(checks, 1);
});
