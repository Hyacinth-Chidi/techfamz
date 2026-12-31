import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { changedPaths, INDEXNOW_KEY, submitToIndexNow } from "./indexnow.ts";

const realFetch = globalThis.fetch;
const realEnv = { ...process.env };
afterEach(() => {
  globalThis.fetch = realFetch;
  for (const name of ["VERCEL_ENV", "NODE_ENV", "NEXTAUTH_URL"]) {
    delete process.env[name];
    if (realEnv[name] !== undefined) Object.assign(process.env, { [name]: realEnv[name] });
  }
});

/** Submits one post from a server with these settings and returns what was sent to the search engines. */
async function sentFrom(env: { VERCEL_ENV?: string; NODE_ENV?: string; NEXTAUTH_URL?: string }) {
  for (const name of ["VERCEL_ENV", "NODE_ENV", "NEXTAUTH_URL"]) delete process.env[name];
  Object.assign(process.env, env);
  const sent: { host: string; key: string; urlList: string[] }[] = [];
  globalThis.fetch = async (_url, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response(null, { status: 200 });
  };
  await submitToIndexNow(["/blog/my-post", "/blog"]);
  return sent;
}

test("a VPS that runs the live site tells the search engines", async () => {
  const sent = await sentFrom({ NODE_ENV: "production", NEXTAUTH_URL: "https://www.techfamz.com" });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].host, "www.techfamz.com");
  assert.equal(sent[0].key, INDEXNOW_KEY);
  assert.deepEqual(sent[0].urlList, ["https://www.techfamz.com/blog/my-post", "https://www.techfamz.com/blog"]);
});

test("the live address may be written with a slash at the end or without www", async () => {
  for (const NEXTAUTH_URL of ["https://www.techfamz.com/", "https://techfamz.com"]) {
    assert.equal((await sentFrom({ NODE_ENV: "production", NEXTAUTH_URL })).length, 1, NEXTAUTH_URL);
  }
});

test("a test address, this PC, a missing address and a wrong one send nothing", async () => {
  for (const NEXTAUTH_URL of ["http://techfamz-website-abc.traefik.me", "https://www.techfamz.com.example.org", "http://localhost:3000", "", "techfamz"]) {
    assert.equal((await sentFrom({ NODE_ENV: "production", NEXTAUTH_URL })).length, 0, NEXTAUTH_URL);
  }
  assert.equal((await sentFrom({ NODE_ENV: "production" })).length, 0);
});

test("the development server sends nothing, even with the live address", async () => {
  assert.equal((await sentFrom({ NODE_ENV: "development", NEXTAUTH_URL: "https://www.techfamz.com" })).length, 0);
});

test("on Vercel only the production deployment sends, as before", async () => {
  assert.equal((await sentFrom({ VERCEL_ENV: "production", NODE_ENV: "production" })).length, 1);
  assert.equal((await sentFrom({ VERCEL_ENV: "preview", NODE_ENV: "production", NEXTAUTH_URL: "https://www.techfamz.com" })).length, 0);
});

test("a change of a service or a product tells the search engines about its page and the list", () => {
  const live = { slug: "slimshot", published: true };
  const hidden = { slug: "slimshot", published: false };
  assert.deepEqual(changedPaths("/products", hidden, live), ["/products/slimshot", "/products"]);
  assert.deepEqual(changedPaths("/products", live, hidden), ["/products/slimshot", "/products"]);
  assert.deepEqual(changedPaths("/services", null, hidden), []);
});
