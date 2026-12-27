import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { orNothing } from "./or-nothing.ts";

const realError = console.error;
afterEach(() => {
  console.error = realError;
});

test("gives the rows that were loaded", async () => {
  assert.deepEqual(await orNothing("posts", async () => [1, 2, 3]), [1, 2, 3]);
});

test("gives an empty list and writes the reason to the log when loading fails", async () => {
  const logged: unknown[][] = [];
  console.error = (...args: unknown[]) => void logged.push(args);
  const reason = new Error("database is off");

  const rows = await orNothing("posts", async () => {
    throw reason;
  });

  assert.deepEqual(rows, []);
  assert.equal(logged.length, 1);
  assert.match(String(logged[0][0]), /posts/);
  assert.equal(logged[0][1], reason);
});

test("also catches an error thrown before loading starts", async () => {
  console.error = () => {};
  const rows = await orNothing<number>("posts", () => {
    throw new Error("no connection string");
  });
  assert.deepEqual(rows, []);
});
