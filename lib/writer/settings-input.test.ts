import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_SETTINGS } from "./config.ts";
import { feedAddress, readSites, scheduleProblem } from "./settings-input.ts";

const ok = { hours: [7, 13, 18], timeZone: "Africa/Lagos", maxWaiting: 9 };

test("a normal schedule is accepted, also with fewer sessions", () => {
  assert.equal(scheduleProblem(ok), null);
  assert.equal(scheduleProblem({ ...ok, hours: [18] }), null);
});
test("two sessions in the same part of the day are refused, and the reason names it", () =>
  assert.match(scheduleProblem({ ...ok, hours: [7, 9, 18] }) ?? "", /two Morning sessions/));
test("wrong hours, time zones and limits are refused", () => {
  assert.match(scheduleProblem({ ...ok, hours: [] }) ?? "", /at least one/);
  for (const hour of [24, -1, 7.5, NaN]) assert.match(scheduleProblem({ ...ok, hours: [hour] }) ?? "", /whole hour/);
  for (const timeZone of ["Mars/Base", ""]) assert.match(scheduleProblem({ ...ok, timeZone }) ?? "", /time zone/);
  for (const maxWaiting of [0, 51, 2.5]) assert.match(scheduleProblem({ ...ok, maxWaiting }) ?? "", /1 to 50/);
});

test("search sites can be pasted as addresses, and are kept once", () =>
  assert.deepEqual(readSites("https://www.TechCabal.com/category/news?x=1\n\n techcabal.com, blog.google\r\nnews.un.org/en"), {
    sites: ["techcabal.com", "blog.google", "news.un.org"], wrong: [],
  }));
test("lines that are not a website are named", () => assert.deepEqual(readSites("techcabal\nblog.google\nmy site.com"), { sites: ["blog.google"], wrong: ["techcabal", "my site.com"] }));

test("a feed address may be typed without https", () => {
  assert.equal(feedAddress(" techcabal.com/feed/ "), "https://techcabal.com/feed/");
  assert.equal(feedAddress("http://a.test/rss"), "http://a.test/rss");
});
test("other addresses are not feeds", () => {
  for (const bad of ["", "ftp://a.test/x", "javascript:alert(1)", "https://user:pass@a.test/", "just words"]) assert.equal(feedAddress(bad), null);
});

test("the settings a new writer starts with pass the owner's own checks", () => {
  const { sessionHours, timeZone, maxWaitingDrafts, mainModel, backupModels } = DEFAULT_SETTINGS;
  assert.equal(scheduleProblem({ hours: sessionHours, timeZone, maxWaiting: maxWaitingDrafts }), null);
  // Nobody may be charged before choosing a paid model
  assert.ok([mainModel, ...backupModels].every((id) => id.endsWith(":free")));
  assert.ok(!backupModels.includes(mainModel));
});
