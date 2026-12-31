import { test } from "node:test";
import assert from "node:assert/strict";
import { jsonForPage, productData, serviceData } from "./structured-data.ts";

test("a text can never close the script it stands in", () => {
  const html = jsonForPage({ name: "</script><script>alert(1)</script>" });
  assert.ok(!html.includes("<"));
  assert.equal(JSON.parse(html).name, "</script><script>alert(1)</script>");
});

test("a service names its page, its provider and the way to it", () => {
  const data = serviceData({ slug: "mobile-app-development", name: "Mobile app development", line: "Android and iOS applications." });
  const [service, crumbs] = data["@graph"];
  assert.equal(service["@type"], "Service");
  assert.equal(service.url, "https://www.techfamz.com/services/mobile-app-development");
  assert.deepEqual(crumbs.itemListElement.map((item: { name: string }) => item.name), ["Services", "Mobile app development"]);
});

test("a product only says what is known about it", () => {
  const product = { slug: "slimshot", name: "SlimShot", about: "A video studio.", kind: "Mobile app", url: "https://play.google.com/store/apps/details?id=x", icon: "/products/slimshot-icon.webp", pictures: [], status: "live" };
  const [app] = productData(product)["@graph"];
  assert.deepEqual([app["@type"], app.operatingSystem, app.image], ["MobileApplication", "Android", "https://www.techfamz.com/products/slimshot-icon.webp"]);

  const [plain] = productData({ ...product, kind: "Business software", url: "", icon: "" })["@graph"];
  assert.equal(plain["@type"], "SoftwareApplication");
  assert.ok(!("operatingSystem" in plain) && !("image" in plain) && !("sameAs" in plain));
});
