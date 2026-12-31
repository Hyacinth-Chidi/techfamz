import { test } from "node:test";
import assert from "node:assert/strict";
import { inSentence, pairs, productHeading, serviceTitle, titleCase } from "./text.ts";

test("reads one point from each line: the name before the first colon, the explanation after it", () => {
  assert.deepEqual(pairs("Fees: See who has paid.\n\n  Pay with: Card: bank or money \nWorks everywhere"), [
    { name: "Fees", text: "See who has paid." },
    { name: "Pay with", text: "Card: bank or money" },
    { name: "Works everywhere", text: "" },
  ]);
  assert.deepEqual(pairs(""), []);
});

test("a web address in a line without a name is not cut at its colon", () => {
  assert.deepEqual(pairs("https://vesmo.techfamz.com"), [{ name: "https://vesmo.techfamz.com", text: "" }]);
});

test("writes a name as a title and leaves small words and short forms alone", () => {
  assert.equal(titleCase("Website design and development"), "Website Design and Development");
  assert.equal(titleCase("AI and automation"), "AI and Automation");
  assert.equal(titleCase("the iOS app for schools"), "The iOS App for Schools");
});

test("puts a name in a sentence", () => {
  assert.equal(inSentence("Mobile app development"), "mobile app development");
  assert.equal(inSentence("AI and automation"), "AI and automation");
});

test("the title of a service says what it is and where", () => {
  assert.equal(serviceTitle("Custom software development"), "Custom Software Development in Nigeria");
});

test("the heading of a product says what it is, when the owner wrote it down", () => {
  assert.equal(productHeading({ name: "SlimShot", title: "AI Video Editor" }), "SlimShot: AI Video Editor");
  assert.equal(productHeading({ name: "SlimShot", title: "" }), "SlimShot");
});
