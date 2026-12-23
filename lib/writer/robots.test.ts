import { test } from "node:test";
import assert from "node:assert/strict";
import { mayUse, readRobots } from "./robots.ts";

const BBC = "# No retrieval-augmented generation (RAG) using our content\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: *\nDisallow: /private";

test("reads AI blocks and written rules", () => {
  const v = readRobots(BBC, "/news/1");
  assert.equal(v.pathAllowed, true);
  assert.deepEqual(v.aiBotsBlocked, ["GPTBot", "ClaudeBot"]);
  assert.equal(v.restrictions.length, 1);
  assert.equal(mayUse(v, false), false);
  assert.equal(mayUse(v, true), true); // the owner added it after seeing the warning
});
test("a blocked path is never used", () => assert.equal(mayUse(readRobots(BBC, "/private/x"), true), false));
test("no robots file means allowed", () => assert.equal(mayUse(readRobots("", "/x"), false), true));
test("a rule for our own bot wins over the general one", () => {
  const txt = "User-agent: *\nDisallow:\n\nUser-agent: TechfamzBot\nDisallow: /";
  assert.equal(readRobots(txt, "/x").pathAllowed, false);
});
test("the longest matching rule wins, with wildcards and end marks", () => {
  const txt = "User-agent: *\nDisallow: /news\nAllow: /news/public\nDisallow: /*.pdf$";
  assert.equal(readRobots(txt, "/news/1").pathAllowed, false);
  assert.equal(readRobots(txt, "/news/public/1").pathAllowed, true);
  assert.equal(readRobots(txt, "/a/b.pdf").pathAllowed, false);
  assert.equal(readRobots(txt, "/a/b.pdf?x=1").pathAllowed, true);
});
test("a bot that may read everything except one folder is not blocked", () => {
  assert.deepEqual(readRobots("User-agent: GPTBot\nDisallow: /admin", "/x").aiBotsBlocked, []);
});
test("a content signal against AI input is a restriction, one against training only is not", () => {
  assert.equal(readRobots("User-agent: *\nContent-Signal: search=yes, ai-input=no\nAllow: /", "/x").restrictions.length, 1);
  assert.equal(readRobots("User-agent: *\nContent-Signal: search=yes, ai-train=no\nAllow: /", "/x").restrictions.length, 0);
});
test("ordinary comments are not restrictions", () => {
  assert.deepEqual(readRobots("# No need to crawl search pages\n# Said by the main team\nUser-agent: *\nDisallow: /search", "/x").restrictions, []);
});
