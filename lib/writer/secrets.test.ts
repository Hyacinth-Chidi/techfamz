import { test } from "node:test";
import assert from "node:assert/strict";
import { decryptSecret, encryptSecret, hasWorkingKey } from "./secrets.ts";

const KEY_A = "a".repeat(43);
const KEY_B = "b".repeat(43);

test("round trip, and a different secret returns null", () => {
  const s = encryptSecret("sk-or-abc", KEY_A);
  assert.equal(decryptSecret(s, KEY_A), "sk-or-abc");
  assert.equal(decryptSecret(s, KEY_B), null);
  assert.ok(!s.includes("sk-or"));
});
test("the same key looks different every time it is stored", () =>
  assert.notEqual(encryptSecret("sk-or-abc", KEY_A), encryptSecret("sk-or-abc", KEY_A)));
test("changed or damaged text returns null instead of crashing", () => {
  const s = encryptSecret("sk-or-abc", KEY_A);
  const last = s.at(-1) === "A" ? "B" : "A";
  for (const bad of ["", "v1", "v1.a.b.c", "v2" + s.slice(2), s.slice(0, -8), s.slice(0, -2) + last + "A"]) assert.equal(decryptSecret(bad, KEY_A), null, bad);
});
test("refuses to store a key without a proper secret", () => assert.throws(() => encryptSecret("sk-or-abc", "short"), /WRITER_ENCRYPTION_KEY/));

test("a key counts as working only when it is ready and the server can still read it", () => {
  const encrypted = encryptSecret("sk-or-v1-test", KEY_A);
  assert.equal(hasWorkingKey([{ status: "ready", encrypted }], KEY_A), true);
  assert.equal(hasWorkingKey([{ status: "ready", encrypted }], KEY_B), false);
  assert.equal(hasWorkingKey([{ status: "no-credit", encrypted }], KEY_A), false);
  assert.equal(hasWorkingKey([], KEY_A), false);
});
