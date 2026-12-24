import { test } from "node:test";
import assert from "node:assert/strict";
import { AiFailError, AiWaitError, createAi, parseModels, type KeyStatus, type LiveKey } from "./openrouter.ts";

type Reply = { status?: number; body?: unknown } | Error;
const NOW = new Date("2026-12-23T12:00:00Z");
const hoursAgo = (h: number) => new Date(NOW.getTime() - h * 3_600_000);
const answer = (content: string, extra: object = {}, usage: object = { cost: 0.002 }) => ({
  body: { model: "maker/model:free", choices: [{ finish_reason: "stop", message: { content, ...extra } }], usage },
});
const OK = answer("hello");
const P = { system: "s", user: "u", maxTokens: 100 };
const key = (n: number, status: KeyStatus = "ready", statusAt: Date | null = null): LiveKey => ({ id: `k${n}`, secret: `key${n}`, status, statusAt });
const limit = (status: number, limit_source: string) => ({ status, body: { error: { message: "no", metadata: { limit_source } } } });

function setup(replies: Reply[], keys = [key(1), key(2)], searchModels = ["maker/model:free"]) {
  const used: string[] = [];
  const marks: [string, KeyStatus][] = [];
  const bodies: Record<string, unknown>[] = [];
  const fakeFetch = (async (_url, init) => {
    used.push(new Headers(init?.headers).get("authorization")!.replace("Bearer ", ""));
    bodies.push(JSON.parse(String(init?.body)));
    const next = replies.shift();
    if (!next) throw new Error("unexpected extra request");
    if (next instanceof Error) throw next;
    return new Response(typeof next.body === "string" ? next.body : JSON.stringify(next.body ?? {}), { status: next.status ?? 200 });
  }) as typeof fetch;
  const ai = createAi({
    keys, models: ["main/model", "backup/model:free"], searchModels, fetch: fakeFetch, now: () => NOW,
    onKeyStatus: async (id, status) => void marks.push([id, status]),
  });
  return { ai, used, marks, bodies };
}

test("asks for the main model with its backups, and reports model and cost", async () => {
  const { ai, bodies } = setup([OK]);
  assert.deepEqual(await ai.complete(P), { text: "hello", model: "maker/model:free", costUsd: 0.002 });
  assert.deepEqual(bodies[0].models, ["main/model", "backup/model:free"]);
  assert.equal(bodies[0].tools, undefined);
});
for (const [name, reply, expected] of [
  ["no credit", limit(402, "openrouter_credits"), "no-credit"],
  ["no credit, without details", { status: 402 }, "no-credit"],
  ["key limit", limit(403, "openrouter_key_limit"), "limit-reached"],
  ["budget limit", limit(403, "openrouter_guardrail_budget"), "limit-reached"],
  ["bad key", { status: 401 }, "invalid"],
] as const)
  test(`${name}: switches to the next key`, async () => {
    const { ai, used, marks } = setup([reply, OK]);
    assert.equal((await ai.complete(P)).text, "hello");
    assert.deepEqual(used, ["key1", "key2"]);
    assert.deepEqual(marks, [["k1", expected]]);
  });
test("a key found empty is not asked again in the same run", async () => {
  const { ai, used } = setup([limit(402, "openrouter_credits"), OK, OK]);
  await ai.complete(P);
  await ai.complete(P);
  assert.deepEqual(used, ["key1", "key2", "key2"]);
});
test("free daily limit: waits and does not switch keys", async () => {
  const { ai, used } = setup([{ status: 429 }]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.deepEqual(used, ["key1"]);
});
test("a full in-flight budget waits, and the key stays ready", async () => {
  const { ai, marks } = setup([limit(402, "openrouter_in_flight_budget")]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.deepEqual(marks, []);
});
test("a skipped key is tried again after 24 hours, not before", async () => {
  const early = setup([OK], [key(1, "no-credit", hoursAgo(23)), key(2)]);
  await early.ai.complete(P);
  assert.deepEqual(early.used, ["key2"]);
  const late = setup([OK], [key(1, "no-credit", hoursAgo(25)), key(2)]);
  await late.ai.complete(P);
  assert.deepEqual(late.used, ["key1"]);
  assert.deepEqual(late.marks, [["k1", "ready"]]);
});
test("no usable key waits, without a request", async () => {
  const { ai, used } = setup([], [key(1, "invalid", hoursAgo(1)), key(2, "limit-reached", hoursAgo(1))]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.deepEqual(used, []);
});
test("every key running out waits", async () => {
  const { ai, marks } = setup([{ status: 401 }, limit(402, "openrouter_credits")]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.equal(marks.length, 2);
});
test("another refusal fails without blaming the key", async () => {
  const { ai, used, marks } = setup([{ status: 403, body: { error: { message: "Flagged by moderation" } } }]);
  await assert.rejects(ai.complete(P), (e: Error) => e instanceof AiFailError && e.message.includes("Flagged by moderation"));
  assert.deepEqual([used, marks], [["key1"], []]);
});
test("an empty answer fails, even with reasoning, and its cost is kept", async () => {
  const { ai } = setup([answer("  ", { reasoning: "Let me think..." }, { cost: 0.01 })]);
  await assert.rejects(ai.complete(P), (e: Error) => e instanceof AiFailError && e.costUsd === 0.01);
});
test("a cut-off answer fails", async () => {
  const { ai } = setup([{ body: { choices: [{ finish_reason: "length", message: { content: "Half an art" } }], usage: { cost: 0.03 } } }]);
  await assert.rejects(ai.complete(P), (e: Error) => e instanceof AiFailError && /cut off/.test(e.message) && e.costUsd === 0.03);
});
test("thinking gets a fixed share of the length limit, so it cannot use up the whole answer", async () => {
  const { ai, bodies } = setup([OK, OK, OK]);
  await ai.complete({ ...P, maxTokens: 12_000 });
  await ai.complete({ ...P, maxTokens: 4000 });
  await ai.search("q", []);
  // Only one of max_tokens and effort may be sent; 1024 is the least some models accept
  assert.deepEqual(bodies.map((b) => b.reasoning), [
    { max_tokens: 2400, exclude: true },
    { max_tokens: 1024, exclude: true },
    { max_tokens: 1024, exclude: true },
  ]);
});
test("a cut-off answer tells the owner what to do", async () => {
  const { ai } = setup([{ body: { choices: [{ finish_reason: "length", message: { content: "" } }] } }]);
  await assert.rejects(ai.complete(P), /choose another model/);
});
test("a busy model waits, and is not mistaken for the owner's own limit", async () => {
  const { ai, used, marks } = setup([limit(429, "upstream_provider_shared_pool")]);
  await assert.rejects(ai.complete(P), (e: Error) => e instanceof AiWaitError && /busy/.test(e.message) && !/limit/.test(e.message));
  assert.deepEqual([used, marks], [["key1"], []]);
});
test("an error inside a successful answer fails", async () => {
  await assert.rejects(setup([{ body: { error: { message: "Provider returned error" } } }]).ai.complete(P), AiFailError);
  await assert.rejects(setup([{ body: { choices: [{ finish_reason: "error", error: { message: "x" }, message: { content: "part" } }] } }]).ai.complete(P), AiFailError);
});
test("a web page instead of an answer, or no connection, fails", async () => {
  await assert.rejects(setup([{ body: "<html>Bad gateway</html>" }]).ai.complete(P), AiFailError);
  await assert.rejects(setup([new TypeError("fetch failed")]).ai.complete(P), AiFailError);
});
test("errors never contain the key", async () => {
  const { ai } = setup([{ status: 500, body: { error: { message: "Upstream failed for key1" } } }]);
  await assert.rejects(ai.complete(P), (e: Error) => e instanceof AiFailError && !`${e.message}${e.stack}`.includes("key1"));
});

test("search is limited to the trusted sites and returns each page once", async () => {
  const cite = (url: string, title = "T") => ({ type: "url_citation", url_citation: { url, title } });
  const { ai, bodies } = setup([answer("", { annotations: [cite("https://a.com/1", "One"), cite("https://a.com/1"), { type: "file" }, cite("https://b.com/2")] }, { cost: 0.007 })]);
  const r = await ai.search("the story", ["a.com", "b.com"]);
  assert.deepEqual(r.hits, [{ url: "https://a.com/1", title: "One" }, { url: "https://b.com/2", title: "T" }]);
  assert.equal(r.costUsd, 0.007);
  assert.deepEqual(bodies[0].tools, [{ type: "openrouter:web_search", parameters: { engine: "exa", max_results: 6, max_uses: 1, allowed_domains: ["a.com", "b.com"] } }]);
});
test("no credit for a search does not stop the free models", async () => {
  const { ai, used, marks } = setup([limit(402, "openrouter_credits"), limit(403, "openrouter_key_limit"), OK]);
  await assert.rejects(ai.search("q", []), (e: Error) => e instanceof AiFailError && /credit/.test(e.message));
  assert.deepEqual(marks, []);
  assert.equal((await ai.complete(P)).text, "hello");
  assert.deepEqual(used, ["key1", "key2", "key1"]);
});
test("a search uses the next key when the first has no credit", async () => {
  const { ai, used } = setup([limit(402, "openrouter_credits"), OK]);
  assert.equal((await ai.search("q", [])).text, "hello");
  assert.deepEqual(used, ["key1", "key2"]);
});
test("search without a site list leaves the filter out", async () => {
  const { ai, bodies } = setup([OK]);
  await ai.search("q", []);
  assert.ok(!JSON.stringify(bodies[0].tools).includes("allowed_domains"));
});
test("search without a model that can search makes no request", async () => {
  const { ai, used } = setup([], [key(1)], []);
  assert.deepEqual((await ai.search("q", [])).hits, []);
  assert.deepEqual(used, []);
});

test("the model list shows free and paid text models only", () => {
  const model = (id: string, prompt: string, completion: string, output = ["text"], supported_parameters = ["tools"]) => ({
    id, name: id.toUpperCase(), pricing: { prompt, completion }, architecture: { input_modalities: ["text"], output_modalities: output }, supported_parameters,
  });
  const list = parseModels({ data: [
    model("b/paid", "0.0000025", "0.00001"), model("a/free:free", "0", "0", ["text"], []), model("music/maker", "0", "0", ["audio", "text"]),
    model("auto/router", "-1", "-1"), { id: "broken" }, null,
  ] });
  assert.deepEqual(list, [
    { id: "a/free:free", name: "A/FREE:FREE", free: true, inputPerMillion: 0, outputPerMillion: 0, canSearch: false },
    { id: "b/paid", name: "B/PAID", free: false, inputPerMillion: 2.5, outputPerMillion: 10, canSearch: true },
  ]);
  assert.deepEqual(parseModels({ error: "down" }), []);
});
test("without a chosen model nothing is sent, so OpenRouter cannot pick a paid one", async () => {
  let sent = 0;
  const ai = createAi({
    keys: [key(1)], models: [], searchModels: [], onKeyStatus: async () => {},
    fetch: async () => {
      sent++;
      return new Response("{}");
    },
  });
  await assert.rejects(ai.complete({ system: "s", user: "u", maxTokens: 10 }), (e) => e instanceof AiWaitError && /model/i.test(e.message));
  assert.equal(sent, 0);
});
test("batch models are left out, because they can take a day to answer", () => {
  const model = (id: string, endpoints?: string[]) => ({ id, name: id, endpoints, pricing: { prompt: "0", completion: "0" }, architecture: { output_modalities: ["text"] } });
  const list = parseModels({ data: [model("a/new:batch", ["/api/v1/batches"]), model("a/old:batch"), model("a/both", ["/api/v1/chat/completions", "/api/v1/batches"]), model("a/plain")] });
  assert.deepEqual(list.map((m) => m.id), ["a/both", "a/plain"]);
});
