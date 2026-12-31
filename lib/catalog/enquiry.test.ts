import { test } from "node:test";
import assert from "node:assert/strict";
import { checkEnquiry, createLimiter, replyLink } from "./enquiry.ts";

const good = { name: " Ada ", contact: " ada@example.com ", service: "Mobile app development", message: "We need an app for our shops.", budget: "" };

test("accepts an email address or a phone number, and trims the rest", () => {
  const result = checkEnquiry(good);
  assert.ok(result.ok);
  assert.deepEqual([result.data.name, result.data.contact], ["Ada", "ada@example.com"]);
  assert.ok(checkEnquiry({ ...good, contact: "+234 803 123 4567" }).ok);
  assert.ok(checkEnquiry({ ...good, contact: "0803-123-4567" }).ok);
});

test("says which field needs something, so the form can point at it", () => {
  assert.deepEqual(checkEnquiry({ ...good, message: "Hi" }), { ok: false, field: "message", error: "Tell us a little more about your project." });
  assert.deepEqual(checkEnquiry({ ...good, name: "" }), { ok: false, field: "name", error: "Write your name." });
  for (const contact of ["", "ada", "ada@", "12345", "call me 0803 123 4567 please"]) {
    const result = checkEnquiry({ ...good, contact });
    assert.ok(!result.ok && result.field === "contact", contact);
  }
});

test("does not break on something that is not a form", () => {
  for (const body of [null, "text", 5, [], { name: { a: 1 }, message: ["x"] }]) assert.equal(checkEnquiry(body).ok, false);
});

test("refuses a novel, and shortens the small fields", () => {
  assert.equal(checkEnquiry({ ...good, message: "a".repeat(5001) }).ok, false);
  const result = checkEnquiry({ ...good, budget: "9".repeat(500), service: "s".repeat(500) });
  assert.ok(result.ok && result.data.budget.length === 120 && result.data.service.length === 120);
});

test("links the reply to the client's own way of contact", () => {
  assert.deepEqual(replyLink("ada@example.com", "Mobile app development"), { label: "Reply by email", href: "mailto:ada@example.com?subject=Your%20request%20to%20Techfamz%3A%20Mobile%20app%20development" });
  assert.deepEqual(replyLink("+44 7700 900123", ""), { label: "Reply on WhatsApp", href: "https://wa.me/447700900123" });
  assert.deepEqual(replyLink("0803-123-4567", ""), { label: "Reply on WhatsApp", href: "https://wa.me/2348031234567" });
  assert.deepEqual(replyLink("1234567", ""), { label: "Call", href: "tel:1234567" });
});

test("lets five through in an hour, for each address on its own", () => {
  const allow = createLimiter(5, 3_600_000);
  for (let i = 0; i < 5; i++) assert.ok(allow("a", i));
  assert.equal(allow("a", 10), false);
  assert.ok(allow("b", 10));
  assert.ok(allow("a", 3_600_001));
});

test("forgets old addresses, so it does not grow for ever", () => {
  const allow = createLimiter(5, 1000);
  for (let i = 0; i < 20_000; i++) allow(`address-${i}`, i);
  assert.ok(allow.size() <= 2000, String(allow.size()));
});
