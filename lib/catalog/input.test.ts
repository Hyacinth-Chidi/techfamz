import { test } from "node:test";
import assert from "node:assert/strict";
import { checkProduct, checkService, freeSlug, moveUp, type ProductInput, type ServiceInput } from "./input.ts";

const service: ServiceInput = { name: " Mobile apps ", line: "Apps for phones.", audience: "", about: "We make apps.", delivers: "", proof: "", art: "mobile", status: "live" };
const product: ProductInput = {
  name: "Vesmo", title: "", kind: "Web application", line: "Numbers", about: "Private numbers.", features: "", facts: "", url: "vesmo.techfamz.com", linkText: "",
  icon: "", pictures: [], shape: "phone", featured: true, status: "live",
};

test("saves a tidy service", () => {
  const result = checkService(service);
  assert.ok(result.ok);
  assert.equal(result.data.name, "Mobile apps");
});

test("a name is always needed", () => {
  assert.deepEqual(checkService({ ...service, name: "  " }), { ok: false, error: "Give it a name first." });
  assert.equal(checkProduct({ ...product, name: "!!!" }).ok, false);
});

test("something hidden may be unfinished, but what visitors see needs its texts", () => {
  assert.ok(checkService({ ...service, line: "", about: "", status: "hidden" }).ok);
  assert.deepEqual(checkService({ ...service, line: "" }), { ok: false, error: "Write the one line before you show it on the site, or save it as hidden." });
  assert.deepEqual(checkProduct({ ...product, about: " ", status: "soon" }), { ok: false, error: "Write the description before you show it on the site, or save it as hidden." });
});

test("unknown choices fall back to a safe one", () => {
  const s = checkService({ ...service, art: "constructor", status: "secret" });
  assert.ok(s.ok && s.data.art === "custom" && s.data.status === "hidden");
  const p = checkProduct({ ...product, kind: "Rocket", shape: "round" });
  assert.ok(p.ok && p.data.kind === "Web application" && p.data.shape === "wide");
});

test("completes a web address and refuses what is not one", () => {
  const p = checkProduct(product);
  assert.ok(p.ok && p.data.url === "https://vesmo.techfamz.com/");
  for (const url of ["javascript:alert(1)", "not a link", "ftp://a.com", "https://"]) assert.equal(checkProduct({ ...product, url }).ok, false, url);
  assert.ok(checkProduct({ ...product, url: "" }).ok);
});

test("the button gets words when there is a link without them", () => {
  const text = (url: string, linkText = "") => {
    const p = checkProduct({ ...product, url, linkText });
    return p.ok && p.data.linkText;
  };
  assert.equal(text("vesmo.techfamz.com"), "Open Vesmo");
  assert.equal(text("https://play.google.com/store/apps/details?id=x"), "Get it on Google Play");
  assert.equal(text("vesmo.techfamz.com", " Try it "), "Try it");
  assert.equal(text(""), "");
});

test("keeps only pictures the site can show", () => {
  const ours = ["/products/a.webp", "https://res.cloudinary.com/x/y.png"];
  const p = checkProduct({ ...product, pictures: [...ours, "https://evil.test/a.png", "/admin", "//evil.test/a.png"], icon: "https://evil.test/i.png" });
  assert.ok(p.ok);
  assert.deepEqual([p.data.pictures, p.data.icon], [ours, ""]);
});

test("refuses a text that is far too long", () => {
  assert.equal(checkService({ ...service, about: "a".repeat(5001) }).ok, false);
});

test("makes the address from the name, and another one when it is taken", () => {
  assert.equal(freeSlug("Payments & integrations!", []), "payments-and-integrations");
  assert.equal(freeSlug("Vesmo", ["vesmo", "vesmo-2"]), "vesmo-3");
});

test("moves one thing up and leaves the rest in order", () => {
  assert.deepEqual(moveUp(["a", "b", "c"], "c"), ["a", "c", "b"]);
  assert.deepEqual(moveUp(["a", "b"], "a"), ["a", "b"]);
  assert.deepEqual(moveUp(["a", "b"], "gone"), ["a", "b"]);
});
