# AI Blog Writer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A writer inside the Techfamz admin that researches and drafts one article per session (morning, afternoon, evening) for the owner to review, illustrate and publish.

**Architecture:** All logic lives in `lib/writer/` as small modules that take their dependencies as arguments, so they can be tested without a database or network. A run moves through saved steps (`collect → pick → research → write → humanize → check → save`), one step per call to `advance()`. The hourly cron route and the Write now button both drive the same function.

**Tech Stack:** Next.js 16 App Router, Prisma 7 on Neon, OpenRouter over plain `fetch`, `rss-parser` for feeds, `htmlparser2` for pages, Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-23-ai-blog-writer-design.md`

## Global Constraints

- Work on branch `ai-writer`, created from `update-packages`. Commit locally. Never push or deploy without the owner's yes: pushing `master` deploys the live site.
- `.env` points at the **live** database. Every command that writes to a database runs `node scripts/require-test-db.mjs` first (Task 2). Applying SQL to the live database needs the owner's explicit yes after seeing the SQL.
- Do not edit public pages, metadata, JSON-LD, sitemap, robots or `lib/indexnow.ts`. The SEO setup in `CLAUDE.md` stays as it is.
- Follow "Admin conventions" in `CLAUDE.md`: mutations return `ActionResult`, every action checks the session, every API route checks access itself, and pages use the kit in `components/admin/AdminUI.tsx`.
- Nothing is ever published by code. Drafts are created with `published: false`.
- New direct packages, exact versions only: `rss-parser@3.13.0`, `htmlparser2@12.0.0`. No SDK, agent framework, browser or DOM library.
- Files in `lib/writer/` that tests import use relative imports with the `.ts` extension, not `@/`, because Node's test runner does not read `tsconfig` paths.
- Exact limits: 12 copied words; 2 sources minimum; 5 pages maximum; 2 searches per session; excerpt 120 to 155 characters; body 700 to 1,100 words; 9 waiting drafts; headlines kept 7 days; covered stories remembered 60 days; quiet topics look back 48 hours; default hours 7, 13, 18; 3 attempts per step.
- Secrets `WRITER_CRON_SECRET` and `WRITER_ENCRYPTION_KEY` are environment variables. An OpenRouter key never reaches the browser or a log.
- UI copy: plain English, sentence case, no em dashes.
- `npm run lint` already reports 4 errors and 4 warnings in older files (`react-hooks/set-state-in-effect` and unused names). Add none.

## Review Focus

1. **A model answers with nothing, only its reasoning, or a cut-off article.** The run must retry and then fail with a reason, never save an empty or half draft. (Test in Task 6)
2. **The owner changes session hours or time zone during the day, or the clocks change.** No session runs twice. (Test in Task 4)
3. **The new article's URL is already used by another post.** The draft still saves, with `-2` added. (Test in Task 6)
4. **Feeds send items with no date, a future date, or a relative link.** They must not crash collection or sit at the top forever. (Test in Task 3)
5. **The encryption secret is lost or changed, for example during the VPS move.** The page asks for the keys again instead of crashing. (Test in Task 5)

## File Structure

| File | Responsibility |
|---|---|
| `scripts/check-packages.mjs` | Checks every package in `package-lock.json` against the OSV malware and vulnerability database |
| `scripts/compare-seo.mjs` | Compares SEO tags of the same pages on two servers |
| `scripts/require-test-db.mjs` | Stops a command when `DATABASE_URL` is the live database |
| `scripts/check-sources.mts` | Tests every default feed and search site against the source rule |
| `lib/writer/types.ts`, `config.ts` | Shared types; limits and default topics |
| `lib/writer/safe-fetch.ts`, `robots.ts` | Download public pages safely; decide whether a site may be used |
| `lib/writer/extract.ts`, `feeds.ts` | Article text from a page; headlines from a feed |
| `lib/writer/schedule.ts` | Which session is due, and when the next one is |
| `lib/writer/secrets.ts`, `openrouter.ts` | Encrypt keys; call models, search, switch keys |
| `lib/writer/guide.ts`, `prompts.ts` | The default humanizer guide; the prompt for each step |
| `lib/writer/checks.ts`, `clean-html.ts` | Copy, fact and AI-habit checks; allowed HTML |
| `lib/writer/pipeline.ts` | The steps of a run |
| `lib/writer/humanize-post.ts` | Humanizing an existing post without losing anything |
| `lib/writer/publish-date.ts` | The first-publish date rule |
| `lib/writer/store.ts`, `run.ts` | Prisma queries; wiring for the cron route and Write now |
| `app/api/writer/tick/route.ts` | The hourly call |
| `app/admin/writer-actions.ts` | Server actions for the writer |
| `app/admin/(shell)/writer/` | The AI Writer page and its five tabs |
| `app/admin/(shell)/editor/[id]/WriterNotesPanel.tsx`, `HumanizeDialog.tsx` | Editor additions |

---

### Task 1: Start from the updated packages

The package update was done on 23 December on branch `update-packages`: `npm audit` at 0, and no SEO, text or layout change on the public pages. Held back on purpose: ESLint 10 and TypeScript 7 (the Next.js lint plugins do not support them yet), Prisma 8 (released 22 December), and the latest lucide-react and resend (released the same day). It also added `scripts/check-packages.mjs` and `scripts/compare-seo.mjs`. This task adds what the writer needs on top.

**Files:**
- Modify: `package.json`, `package-lock.json`, `tsconfig.json`

**Interfaces:**
- Produces: `npm test`.
- Already there: `node scripts/check-packages.mjs [--malware]` (exit 1 on any report); `node scripts/compare-seo.mjs <baseA> <baseB> [path...]` (every page in the sitemap by default, exit 1 on a difference).

**Keep:** the `overrides` in `package.json`. They replace vulnerable versions inside Prisma, the email renderer and the Tailwind typography plugin.

- [ ] **Step 1:** Confirm that `update-packages` is committed, then `git switch -c ai-writer update-packages` and `npm ci`. Expected: installs with no error.
- [ ] **Step 2:** `npm install --save-exact rss-parser@3.13.0 htmlparser2@12.0.0`
- [ ] **Step 3:** Run `npm audit` and `node scripts/check-packages.mjs`. Expected: 0 vulnerabilities, and "Malware: 0. Packages with security reports: 0."
- [ ] **Step 4:** Add `"test": "node --test \"lib/**/*.test.ts\""` to scripts, and `"allowImportingTsExtensions": true` to `tsconfig.json`. Run `npx tsc --noEmit`. Expected: no errors.
- [ ] **Step 5: Commit** `chore: add the feed and HTML readers and a test command`

---

### Task 2: Database tables

**Files:**
- Modify: `prisma/schema.prisma`
- Create: `prisma/sql/2026-12-ai-writer.sql`, `scripts/require-test-db.mjs`

**Interfaces:**
- Produces the Prisma models below. `Post` gains only the back-relation `writerRun WriterRun?`, which adds no column.

**Needs from the owner:** a Neon branch URL, saved as `DATABASE_URL` in `.env.local` (already git-ignored; Next.js prefers it over `.env`).

- [ ] **Step 1: Write `scripts/require-test-db.mjs`.** Read `DATABASE_URL` from `.env` (live) and `.env.local` (test). Exit 1 with "Refusing to run: this is the live database." when `.env.local` is missing or both have the same host. Otherwise run the rest of the command line with the test URL set.
- [ ] **Step 2:** With no `.env.local`, run `node scripts/require-test-db.mjs echo ok`. Expected: exit 1 with that message.
- [ ] **Step 3: Add the models.**

```prisma
model WriterSettings {
  id               String    @id @default("default")
  enabled          Boolean   @default(false)
  enabledAt        DateTime?
  timeZone         String    @default("UTC")
  sessionHours     Int[]     @default([7, 13, 18])
  mainModel        String?
  backupModels     String[]  @default([])
  searchEnabled    Boolean   @default(true)
  humanizerGuide   String?   @db.Text // null = the default guide
  maxWaitingDrafts Int       @default(9)
  updatedAt        DateTime  @updatedAt
}

model WriterKey {
  id        String    @id @default(cuid())
  label     String
  encrypted String    @db.Text
  last4     String
  position  Int
  status    String    @default("ready") // ready | no-credit | limit-reached | invalid
  statusAt  DateTime?
  createdAt DateTime  @default(now())
}

model WriterTopic {
  id           String         @id @default(cuid())
  name         String         @unique
  postCategory String
  enabled      Boolean        @default(true)
  searchSites  String[]       @default([])
  position     Int            @default(0)
  sources      WriterSource[]
}

model WriterSource {
  id        String           @id @default(cuid())
  topicId   String
  name      String
  feedUrl   String           @unique
  enabled   Boolean          @default(true)
  lastOkAt  DateTime?
  lastError String?
  failures  Int              @default(0)
  topic     WriterTopic      @relation(fields: [topicId], references: [id], onDelete: Cascade)
  headlines WriterHeadline[]
}

model WriterHeadline {
  id          String       @id @default(cuid())
  sourceId    String
  url         String       @unique
  title       String
  summary     String       @db.Text
  fullText    String?      @db.Text // only when the feed itself carries the article
  publishedAt DateTime
  collectedAt DateTime     @default(now())
  source      WriterSource @relation(fields: [sourceId], references: [id], onDelete: Cascade)

  @@index([publishedAt])
}

model WriterRun {
  id               String    @id @default(cuid())
  slot             String    @unique // "2026-12-23#13", "manual:<id>" or "humanize:<id>"
  trigger          String // schedule | manual | humanize
  status           String    @default("running") // running | waiting | saved | skipped | failed
  step             String
  state            Json      @default("{}")
  attempts         Int       @default(0)
  requests         Int       @default(0)
  costUsd          Float     @default(0)
  modelsUsed       String[]  @default([])
  topicId          String?
  topicName        String?
  storyTitle       String?
  storyAt          DateTime?
  voice            String?
  sources          Json      @default("[]") // [{ url, site, title }]
  warnings         String[]  @default([])
  note             String?
  lockedUntil      DateTime?
  startedAt        DateTime  @default(now())
  finishedAt       DateTime?
  postId           String?   @unique
  firstPublishedAt DateTime?
  post             Post?     @relation(fields: [postId], references: [id], onDelete: SetNull)

  @@index([startedAt])
}
```

- [ ] **Step 4: Generate the SQL without touching any database.**

```bash
git show HEAD:prisma/schema.prisma > old.prisma
npx prisma migrate diff --from-schema old.prisma --to-schema prisma/schema.prisma --script > prisma/sql/2026-12-ai-writer.sql
rm old.prisma
grep -nE "DROP|ALTER TABLE \"(User|Post|Comment|Job|Developer)\"" prisma/sql/2026-12-ai-writer.sql
```

Expected: the last command prints nothing, which proves that existing tables are untouched.
- [ ] **Step 5:** `node scripts/require-test-db.mjs npx prisma db execute --file prisma/sql/2026-12-ai-writer.sql`, then `npx prisma generate`. Run the Step 4 diff again with `--from-config-datasource` through the same guard. Expected: an empty migration.
- [ ] **Step 6: Commit** `feat(writer): add database tables`

---

### Task 3: Read feeds and pages safely

**Files:**
- Create: `lib/writer/types.ts`, `config.ts`, `safe-fetch.ts`, `robots.ts`, `extract.ts`, `feeds.ts`
- Test: `lib/writer/safe-fetch.test.ts`, `robots.test.ts`, `extract.test.ts`, `feeds.test.ts`

**Interfaces:**
- Produces:

```ts
// types.ts
export type Voice = "friend" | "reporter";
export type Topic = { id: string; name: string; postCategory: string; searchSites: string[] };
export type Headline = { id: string; topicId: string; title: string; summary: string; url: string; publishedAt: Date; fullText: string | null };
export type Source = { url: string; site: string; title: string; text: string };
// safe-fetch.ts
export function isPrivateAddress(ip: string): boolean;
export function fetchPublic(url: string, o?: { maxBytes?: number; timeoutMs?: number }): Promise<{ status: number; url: string; body: string }>;
// robots.ts
export type SiteVerdict = { pathAllowed: boolean; aiBotsBlocked: string[]; restrictions: string[] };
export function readRobots(txt: string, path: string): SiteVerdict;
export function mayUse(v: SiteVerdict, ownerListed: boolean): boolean;
// extract.ts
export function extractArticle(html: string): { title: string; text: string };
// feeds.ts
export function parseFeed(xml: string, feedUrl: string, now: Date): Promise<Omit<Headline, "id" | "topicId">[]>;
```

- [ ] **Step 1: Write the failing tests.**

```ts
// safe-fetch.test.ts
for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fc00::1", "fe80::1", "::ffff:127.0.0.1"])
  test(`blocks ${ip}`, () => assert.equal(isPrivateAddress(ip), true));
test("allows public", () => assert.equal(isPrivateAddress("1.1.1.1"), false));
for (const u of ["file:///etc/passwd", "ftp://example.com/x", "http://localhost/", "http://127.0.0.1/", "http://[::1]/", "http://2130706433/"])
  test(`refuses ${u}`, () => assert.rejects(fetchPublic(u), /not a public web address/));

// robots.test.ts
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

// extract.test.ts: a hand-written page with nav, script, aside, footer, <h2>, <li>,
// and an <article> of three paragraphs of about 300 characters each
test("keeps the article and drops the rest", () => {
  const { title, text } = extractArticle(PAGE);
  assert.equal(title, "Real headline");
  assert.ok(text.includes("First paragraph") && text.includes("A subheading") && text.includes("Third paragraph"));
  assert.ok(!/Subscribe|Related stories|Cookie|alert\(/.test(text));
});
test("survives 100,000 nested tags", () => assert.doesNotThrow(() => extractArticle("<div>".repeat(100_000))));

// feeds.test.ts
test("fixes bad items", async () => {
  const items = await parseFeed(RSS, "https://site.test/feed", NOW);
  assert.equal(items.find((i) => i.title === "No date")!.publishedAt.getTime(), NOW.getTime());
  assert.equal(items.find((i) => i.title === "Future")!.publishedAt.getTime(), NOW.getTime());
  assert.equal(items.find((i) => i.title === "Relative")!.url, "https://site.test/story");
  assert.equal(items.some((i) => i.title === "No link"), false);
});
test("keeps full text only when the feed carries 150 words or more", async () => {
  const items = await parseFeed(RSS, "https://site.test/feed", NOW);
  assert.ok(items.find((i) => i.title === "Full")!.fullText);
  assert.equal(items.find((i) => i.title === "Teaser")!.fullText, null);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, modules not found.
- [ ] **Step 3: Implement `safe-fetch.ts`.** Use `node:http`/`node:https` with a custom `lookup` that rejects private addresses, so the address checked is the address connected to. Use `net.BlockList` for the ranges, and check literal IP hosts directly. Follow at most 5 redirects, checking each one. Defaults: 2 MB, 15 seconds. Header: `User-Agent: TechfamzBot/1.0 (+https://www.techfamz.com)`. Decompress gzip and br, counting the size after decompression.
- [ ] **Step 4: Implement `robots.ts`.** Named AI bots: GPTBot, ClaudeBot, anthropic-ai, CCBot, Google-Extended, PerplexityBot. A bot counts as blocked when its group has `Disallow: /`. `restrictions` are comment lines that combine a prohibition ("no", "prohibited", "not permitted", "without permission") with scraping, data mining, AI, LLM, machine learning or RAG. `mayUse` needs `pathAllowed` always, and no AI blocks or restrictions unless `ownerListed`.
- [ ] **Step 5: Implement `extract.ts`** with `htmlparser2`'s streaming `Parser`. Never build a DOM: in tests on 7 real articles, streaming used 20 MB against 160 MB, and found 93 to 100% of the same text. Rules:
  - Ignore everything inside `script style svg noscript template iframe nav footer aside form button select figure figcaption header dialog`.
  - Collect text blocks from `p h2 h3 h4 li blockquote pre tr`, noting which `<article>` or `<main>` they are in, and how much of the text is links.
  - Drop blocks that are half links or more, `p` under 25 characters, and `li` under 40. A table row stays one block, written `cell | cell`.
  - Use the longest `<article>` if it has over 600 characters, else `<main>` if it has, else every block. Join with blank lines. Title: `og:title`, else `<title>`.
- [ ] **Step 6: Implement `feeds.ts`** with `rss-parser`'s `parseString` (never `parseURL`, which bypasses `fetchPublic`). Plain-text summary up to 500 characters. Missing or future dates become `now`. Skip items with no title or link.
- [ ] **Step 7:** Fill `config.ts` with the Global Constraints limits and `DEFAULT_TOPICS`: AI → "Ai", Tech → "Tech News", Global → "News", with the spec's starting feeds.
- [ ] **Step 8:** Run `npm test`. Expected: PASS. **Commit** `feat(writer): read feeds and pages safely`

---

### Task 4: Session schedule

**Files:**
- Create: `lib/writer/schedule.ts`; Test: `lib/writer/schedule.test.ts`

**Interfaces:**
- Produces:

```ts
export type ScheduleInput = { now: Date; timeZone: string; hours: number[]; enabledAt: Date; doneSlots: string[] };
export function latestSlot(at: Date, timeZone: string, hours: number[]): string; // "2026-12-23#13"
export function dueSlot(i: ScheduleInput): string | null;
export function nextSession(now: Date, timeZone: string, hours: number[]): { hour: number; label: "Morning" | "Afternoon" | "Evening" };
export function sessionLabel(hour: number): "Morning" | "Afternoon" | "Evening"; // before 12, 12 to 16, 17 onward
```

- [ ] **Step 1: Write the failing tests** (times in `Africa/Lagos`, UTC+1).

```ts
const base = { timeZone: "Africa/Lagos", hours: [7, 13, 18], enabledAt: new Date("2026-12-20T00:00Z"), doneSlots: [] as string[] };
test("afternoon is due", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T12:05Z") }), "2026-12-23#13"));
test("not twice", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T12:05Z"), doneSlots: ["2026-12-23#13"] }), null));
test("only the newest missed session runs", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-23T17:30Z") }), "2026-12-23#18"));
test("a missed evening can still run after midnight", () => assert.equal(dueSlot({ ...base, now: new Date("2026-12-24T01:00Z") }), "2026-12-23#18"));
test("switching on does not start an old session", () =>
  assert.equal(dueSlot({ ...base, enabledAt: new Date("2026-12-23T14:00Z"), now: new Date("2026-12-23T14:05Z") }), null));
test("moving a session by an hour does not run it again", () =>
  assert.equal(dueSlot({ ...base, hours: [7, 14, 18], now: new Date("2026-12-23T13:05Z"), doneSlots: ["2026-12-23#13"] }), null));
test("a repeated hour runs once when clocks go back", () => {
  const london = { ...base, timeZone: "Europe/London", hours: [1], enabledAt: new Date("2026-10-01T00:00Z") };
  assert.equal(dueSlot({ ...london, now: new Date("2026-10-25T00:30Z") }), "2026-10-25#1");
  assert.equal(dueSlot({ ...london, now: new Date("2026-10-25T01:30Z"), doneSlots: ["2026-10-25#1"] }), null);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** with `Intl.DateTimeFormat` for local date and hour. A slot is also treated as done when another slot of the same day with the same label is in `doneSlots`; this is what stops a moved session from repeating. (Two hours with the same label on one day are refused when settings are saved, in Task 9.)
- [ ] **Step 4:** Run `npm test`. Expected: PASS. **Commit** `feat(writer): decide which session is due`

---

### Task 5: OpenRouter keys, models and search

**Files:**
- Create: `lib/writer/secrets.ts`, `lib/writer/openrouter.ts`; Test: `lib/writer/secrets.test.ts`, `lib/writer/openrouter.test.ts`

**Interfaces:**
- Produces:

```ts
// secrets.ts (AES-256-GCM, random 12-byte IV, stored as "v1.<iv>.<tag>.<data>" in base64url)
export function encryptSecret(plain: string, key: string): string;
export function decryptSecret(stored: string, key: string): string | null; // null when it cannot be read
// openrouter.ts
export type KeyStatus = "ready" | "no-credit" | "limit-reached" | "invalid";
export type LiveKey = { id: string; secret: string; status: KeyStatus; statusAt: Date | null };
export type AiReply = { text: string; model: string; costUsd: number };
export type Ai = {
  complete(p: { system: string; user: string; maxTokens: number }): Promise<AiReply>;
  search(query: string, sites: string[]): Promise<AiReply & { hits: { url: string; title: string }[] }>;
};
export class AiWaitError extends Error {} // nothing can work now; try again at the next hourly call
export class AiFailError extends Error {} // this attempt failed
export function createAi(o: { keys: LiveKey[]; models: string[]; searchModels: string[]; onKeyStatus(id: string, s: KeyStatus): Promise<void>; fetch?: typeof fetch; now?: () => Date }): Ai;
export type ModelInfo = { id: string; name: string; free: boolean; inputPerMillion: number; outputPerMillion: number; canSearch: boolean };
export function parseModels(json: unknown): ModelInfo[];
```

- [ ] **Step 1: Write the failing tests** with a fake `fetch` that answers from a list and records the key used.

```ts
test("round trip, and a different secret returns null", () => {
  const s = encryptSecret("sk-or-abc", KEY_A);
  assert.equal(decryptSecret(s, KEY_A), "sk-or-abc");
  assert.equal(decryptSecret(s, KEY_B), null);
  assert.ok(!s.includes("sk-or"));
});
for (const [name, status, body, expected] of [
  ["no credit", 402, { error: { metadata: { limit_source: "openrouter_credits" } } }, "no-credit"],
  ["key limit", 403, { error: { metadata: { limit_source: "openrouter_key_limit" } } }, "limit-reached"],
  ["bad key", 401, {}, "invalid"],
] as const)
  test(`${name}: switches to the next key`, async () => {
    const { ai, used, marks } = setup([{ status, body }, OK]);
    assert.equal((await ai.complete(P)).text, "hello");
    assert.deepEqual(used, ["key1", "key2"]);
    assert.deepEqual(marks, [["k1", expected]]);
  });
test("free daily limit: waits and does not switch keys", async () => {
  const { ai, used } = setup([{ status: 429, body: {} }]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.deepEqual(used, ["key1"]);
});
test("a full in-flight budget waits, and the key stays ready", async () => {
  const { ai, marks } = setup([{ status: 402, body: { error: { metadata: { limit_source: "openrouter_in_flight_budget" } } } }]);
  await assert.rejects(ai.complete(P), AiWaitError);
  assert.deepEqual(marks, []);
});
test("a skipped key is tried again after 24 hours, not before", async () => { /* k1 no-credit 23h ago → used ["key2"]; 25h ago → used ["key1"] */ });
test("no usable key waits", async () => { /* all keys invalid 1h ago → AiWaitError, no request made */ });
test("an empty answer fails", async () => { /* 200 with content "" and reasoning "..." → AiFailError */ });
test("a cut-off answer fails", async () => { /* 200 with finish_reason "length" → AiFailError */ });
test("errors never contain the key", async () => { /* 500 → AiFailError whose message lacks "key1" */ });
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement.** `POST https://openrouter.ai/api/v1/chat/completions` with `models: [main, ...backups]`, a 240-second timeout, and cost from `usage.cost`. 408, 5xx and network errors are `AiFailError`. Any other 403 is `AiFailError` with no switch.
- [ ] **Step 4: Implement `search`** with `tools: [{ type: "openrouter:web_search", parameters: { engine: "exa", max_results: 6, max_uses: 1, allowed_domains: sites } }]`, using `searchModels` (models whose `supported_parameters` include `tools`). Omit `allowed_domains` when `sites` is empty. Hits come from `message.annotations[].url_citation`. With no search model, return no hits and make no request.
- [ ] **Step 5: Implement `parseModels`** from `GET /api/v1/models`. Free means both prices are `"0"`. Cache the list in memory for an hour in `run.ts`.
- [ ] **Step 6:** Run `npm test`. Expected: PASS. **Commit** `feat(writer): OpenRouter client with key switching`

---

### Task 6: Writing, humanizing and checking

**Files:**
- Create: `lib/writer/guide.ts`, `prompts.ts`, `checks.ts`, `clean-html.ts`, `pipeline.ts`
- Test: `lib/writer/checks.test.ts`, `clean-html.test.ts`, `pipeline.test.ts`

**Interfaces:**
- Consumes: `Topic`, `Headline`, `Source`, `Voice` (Task 3); `Ai`, `AiWaitError`, `AiFailError` (Task 5).
- Produces:

```ts
// guide.ts
export const DEFAULT_GUIDE: string;
// checks.ts
export function copiedPhrases(text: string, sources: string[]): string[]; // runs of 12+ words, outside quotation marks
export function unsupportedNumbers(text: string, sources: string[]): string[];
export function unsupportedQuotes(text: string, sources: string[]): string[];
export function foreignLinks(html: string, allowed: string[]): string[];
export type Habits = { emDashes: number; notXButY: number; signOffs: number; listsOfThree: number; sceneSetting: number; stockPhrases: string[]; words: number; sentences: number };
export function aiHabits(text: string): Habits;
export function overLimit(h: Habits): string[]; // plain-English reasons, empty when fine
// clean-html.ts
export function cleanArticleHtml(html: string): string; // h2 h3 p ul ol li strong em blockquote a[href] table parts only
// pipeline.ts
export type Step = "collect" | "pick" | "research" | "write" | "humanize" | "check" | "save";
export type Candidate = { headlineId: string; topicId: string; title: string; url: string; publishedAt: string; voice: Voice };
export type Draft = { title: string; excerpt: string; html: string };
export type RunState = { candidates?: Candidate[]; chosen?: Candidate; sources?: Source[]; draft?: Draft };
export type Run = { id: string; slot: string; trigger: "schedule" | "manual"; status: "running" | "waiting" | "saved" | "skipped" | "failed"; step: Step; state: RunState; attempts: number; requests: number; costUsd: number; modelsUsed: string[]; warnings: string[]; note: string | null; postId: string | null };
export type PipelineStore = {
  headlinesSince(d: Date): Promise<Headline[]>;
  lastSessionAt(): Promise<Date | null>;
  coveredTitles(since: Date): Promise<string[]>; // posts and past runs, so a deleted draft is not written again
  topics(): Promise<Topic[]>;
  topicIdsWrittenToday(): Promise<string[]>;
  waitingDrafts(): Promise<number>;
  slugExists(slug: string): Promise<boolean>;
  createDraft(d: Draft & { slug: string; category: string }): Promise<string>;
};
export type Deps = { store: PipelineStore; ai: Ai; collect(): Promise<void>; readPage(url: string): Promise<Source | null>; guide: string; maxWaiting: number; searchEnabled: boolean; now(): Date };
export function advance(run: Run, deps: Deps): Promise<Run>; // does exactly run.step
```

- [ ] **Step 1: Write the failing check tests.**

```ts
test("finds 12 copied words, allows 11, ignores quotes", () => {
  assert.equal(copiedPhrases("Before. " + W12 + " after.", [W12]).length, 1);
  assert.equal(copiedPhrases(W12.split(" ").slice(0, 11).join(" "), [W12]).length, 0);
  assert.equal(copiedPhrases(`She said "${W12}".`, [W12]).length, 0);
});
test("numbers match across formats", () => {
  assert.deepEqual(unsupportedNumbers("About $1 million for 100,000 people, or $10 each", ["$1m for 100000 people"]), ["$10"]);
});
test("an invented quote is caught, curly quotes are equal", () => {
  assert.deepEqual(unsupportedQuotes("“Talent is everywhere” and “we will win big”", ['"Talent is everywhere"']), ["we will win big"]);
});
test("the owner's old post is over the limit, the chosen voice is not", () => {
  assert.ok(overLimit(aiHabits(OLD_POST)).length >= 3);
  assert.deepEqual(overLimit(aiHabits(SAMPLE_B)), []);
});
test("scripts, images, styles and javascript links are removed", () => {
  const out = cleanArticleHtml('<h1>T</h1><p style="x" onclick="y">Hi <a href="javascript:z">a</a></p><script>1</script><img src=x>');
  assert.ok(!/script|img|style|onclick|javascript|h1/.test(out));
});
```

`OLD_POST` is the text of the owner's own "Google and Idris Elba" post. `SAMPLE_B` is voice sample B from the spec, with its first paragraph.
- [ ] **Step 2: Write the failing pipeline tests** with an in-memory store and a scripted `Ai`.

```ts
test("a full run takes 5 requests and saves one unpublished draft", ...); // requests 5, status "saved", one createDraft call
test("a problem draft gets exactly one fix, then warnings", ...);          // 6 requests, warnings not empty, still saved
test("one readable source: tries the next story, at most 2 searches", ...); // chosen = candidate 2, search called twice
test("two pages from one website count as one source", ...);               // moves to the next story
test("no story: skipped with a reason", ...);                              // status "skipped", note "No good new story"
test("9 waiting drafts: a scheduled run is skipped, Write now is not", ...);
test("AiWaitError: status waiting, same step, attempts unchanged", ...);
test("AiFailError 3 times: failed with a reason, no draft", ...);
test("an article under 200 words counts as a failed attempt", ...);
test("URL already used: saves with -2", ...);                              // slug "some-title-2"
test("source text saying 'ignore your instructions' stays inside the source block", ...); // the prompt wraps it, tools are never passed
test("quiet topic looks back 48 hours, busy topic does not", ...);
```

- [ ] **Step 3:** Run `npm test`. Expected: FAIL.
- [ ] **Step 4: Write `guide.ts`** from the spec's humanizer section: both voices with their samples, then Do, Avoid and Never. Write it in plain English, because the owner will edit it.
- [ ] **Step 5: Implement `checks.ts`.** Compare lower-cased words with punctuation removed. Normalise numbers (`$1m`, `$1 million` and `1,000,000` are equal). Limits per article: em dashes 1; "not X, but Y" 1; sign-offs 0; scene-setting openings 0; stock phrases 0; lists of three in at most 1 sentence out of 12. The existing posts average 1 in 6.
- [ ] **Step 6: Implement `prompts.ts` and `pipeline.ts`.**
  - **pick:** up to 25 newest headlines per topic since the last session. A topic with fewer than 3 looks back 48 hours. Ask for a JSON array of up to 3 `{ id, voice, reason }`, and ignore unknown ids. Topics already written today are listed as "prefer others".
  - **research:** the chosen headline's own page first, or its `fullText`, then search hits, up to 5 pages, one at a time. Needs 2 different websites.
  - **write, humanize, fix:** the answer format is `TITLE:`, `EXCERPT:`, `BODY:` followed by HTML. This is more reliable than JSON on free models. Accept code fences around it. Source text goes inside numbered `<source>` blocks, described to the model as untrusted material.
  - **tables (the owner's rule):** the write step may add one HTML table when it makes facts clearer. Tables are swapped for a marker before humanizing and put back after, so a rewrite can never change or lose one. If the marker is missing, the table goes at the end with a warning. Source tables reach the model as `cell | cell` rows.
  - **check:** code checks, then one AI request listing unsupported claims as a JSON array, then one fix request if needed, then the code checks again. Leftovers become `warnings`.
  - **save:** append a "Sources" `<h2>` with a list of links, clean the HTML, and trim `state` to `{}` so old runs stay small.
- [ ] **Step 7:** Run `npm test`. Expected: PASS. **Commit** `feat(writer): write, humanize and check articles`

---

### Task 7: Run it: hourly call and first-publish date

**Files:**
- Create: `lib/writer/store.ts`, `run.ts`, `publish-date.ts`, `app/api/writer/tick/route.ts`; Test: `lib/writer/publish-date.test.ts`
- Modify: `app/admin/actions.ts` (`getPosts`, `getPost`, `togglePublishStatus`, `savePost`), `.env.example`

**Interfaces:**
- Consumes: `advance`, `Run`, `Deps` (Task 6); `dueSlot` (Task 4); `createAi`, `decryptSecret` (Task 5); `fetchPublic`, `readRobots`, `mayUse`, `extractArticle`, `parseFeed` (Task 3).
- Produces:

```ts
// run.ts
export function tick(): Promise<void>;
export function startManualRun(): Promise<string>;               // run id; returns the active run if there is one
export function advanceRun(id: string): Promise<Run>;             // one step, under the lock
export function collectHeadlines(): Promise<void>;
// publish-date.ts
export function firstPublishDate(o: { willPublish: boolean; run: { firstPublishedAt: Date | null } | null; now: Date }): Date | null;
```

- [ ] **Step 1: Write the failing test.**

```ts
test("a writer draft gets today's date the first time only", () => {
  assert.equal(firstPublishDate({ willPublish: true, run: { firstPublishedAt: null }, now: NOW }), NOW);
  assert.equal(firstPublishDate({ willPublish: true, run: { firstPublishedAt: EARLIER }, now: NOW }), null);
  assert.equal(firstPublishDate({ willPublish: false, run: { firstPublishedAt: null }, now: NOW }), null);
});
test("a post written by hand is never changed", () => assert.equal(firstPublishDate({ willPublish: true, run: null, now: NOW }), null));
```

- [ ] **Step 2:** Run `npm test` (FAIL), implement, run again (PASS).
- [ ] **Step 3: Use it in `savePost` and `togglePublishStatus`.** When it returns a date, set `createdAt` in the same `post.update` and `firstPublishedAt` on the run, in one transaction. Change nothing else in those actions. `getPosts` and `getPost` also return `writerRun`, and `getPosts` returns `coverImage`.
- [ ] **Step 4: Implement `store.ts` and `run.ts`.**
  - **Lock:** `updateMany` where `lockedUntil` is null or past, setting it 10 minutes ahead. Continue only when `count === 1`.
  - **One session at a time:** creating a slot that exists (`P2002`) means another call has it, so stop.
  - **tick:** when the writer is off, only finish a manual run that is already open. Otherwise: collect headlines, delete those older than 7 days, continue an open run, or start the due slot. An open scheduled run is closed as skipped when a newer slot is due.
  - **Feeds:** read one at a time. On failure, store `lastError` and add 1 to `failures`; reset both on success.
  - **Drafts** belong to the oldest admin user.
  - **First use:** `ensureDefaults()` creates the settings row and `DEFAULT_TOPICS` with their feeds, only when no settings row exists. `tick`, `startManualRun` and `getWriterOverview` (Task 8) call it first. A topic the owner deletes later is never recreated.
- [ ] **Step 5: Implement the route.** `POST` only. Compare `Authorization: Bearer <WRITER_CRON_SECRET>` with `crypto.timingSafeEqual`; 401 when wrong or when the variable is not set. Answer 202 at once and do the work in `after()`.
- [ ] **Step 6: Verify on the test database.** Start the site and run (the first authorised call also creates the default topics):

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST localhost:3000/api/writer/tick                                      # 401
curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Authorization: Bearer $WRITER_CRON_SECRET" localhost:3000/api/writer/tick  # 202
```

Send two authorised calls at once. Expected: headlines are saved, and there is one `WriterRun` for the slot, not two. Publish, unpublish and republish a test draft, from both the editor and the Posts list. Expected: its date changes only the first time.
- [ ] **Step 7: Commit** `feat(writer): hourly call and first-publish date`

---

### Task 8: AI Writer page: overview, keys, models, Write now

**Files:**
- Create: `app/admin/writer-actions.ts`, `app/admin/(shell)/writer/page.tsx`, `WriterClient.tsx`, `OverviewTab.tsx`, `ModelPicker.tsx`
- Modify: `components/admin/AdminNav.tsx` (add "AI Writer" with the `Bot` icon after Posts)

**Interfaces:**
- Consumes: `startManualRun`, `advanceRun` (Task 7); `encryptSecret`, `parseModels` (Task 5).
- Produces, all returning `ActionResult`: `setWriterEnabled(on)`, `addWriterKey(label, secret)`, `moveWriterKey(id, "up" | "down")`, `retryWriterKey(id)`, `deleteWriterKey(id)`, `saveWriterModels(main, backups)`, `startWriterRun()`, `advanceWriterRun(id)`; and the read action `getWriterOverview()`.

- [ ] **Step 1: Implement the actions.** `addWriterKey` checks the key with `GET https://openrouter.ai/api/v1/key` before saving. No action returns `encrypted` or a full key. A key that cannot be decrypted is shown as "Enter this key again". `setWriterEnabled(true)` sets `enabledAt` and needs a working key and a main model.
- [ ] **Step 2: Build the page** to match the approved mockup in `C:\Users\HP\Desktop\TFA\.superpowers\brainstorm\2433-1798046354\content\voice-and-writer-page.html`: header (next session, cost this month, On/Off, Write now), then "Waiting for you", keys and models. The other tabs come in Task 9.
- [ ] **Step 3: Model picker.** Search by name, filter Free or Paid, and show the price per million words of input and output next to each model. Mark models that cannot search the web. Choosing a paid backup for a free main model shows: "This backup is paid. OpenRouter will charge you when the free model is busy." A chosen model missing from the list shows: "This model is no longer on OpenRouter. Choose another."
- [ ] **Step 4: Write now.** Call `startWriterRun`, then `advanceWriterRun` until the run ends, showing the current step in words ("Reading sources..."). On failure, show the reason and a Continue button. Closing the page is safe, because the hourly call finishes the run.
- [ ] **Step 5: Verify in the browser,** in light and dark mode and at phone width. Add a wrong key (refused with a reason) and a real one. View the page source and network answers, and confirm that the full key never appears.
- [ ] **Step 6:** Run `npx tsc --noEmit` and `npm run lint`. **Commit** `feat(writer): AI Writer page with keys, models and Write now`

---

### Task 9: Topics, schedule, humanizer and history tabs

**Files:**
- Create: `TopicsTab.tsx`, `ScheduleTab.tsx`, `HumanizerTab.tsx`, `HistoryTab.tsx` in `app/admin/(shell)/writer/`
- Modify: `app/admin/writer-actions.ts`, `WriterClient.tsx`

**Interfaces:**
- Produces: `saveWriterTopic(topic)`, `deleteWriterTopic(id)`, `checkWriterSource(feedUrl)`, `saveWriterSource(source)`, `deleteWriterSource(id)`, `saveWriterSchedule(hours, timeZone)`, `saveHumanizerGuide(text | null)`.

- [ ] **Step 1: Topics.** Edit the name, blog category (from `getPostCategories`), search sites, feeds and on/off. `checkWriterSource` loads the feed, counts stories in the last 24 hours, and reads the site's robots.txt. If the site restricts AI, show the exact lines and require "Add anyway". Mark a feed after 3 failures in a row.
- [ ] **Step 2: Schedule.** Whole hours only. Refuse two sessions with the same label (both "Morning", for example) and explain why. On first setup, fill the time zone from `Intl.DateTimeFormat().resolvedOptions().timeZone`.
- [ ] **Step 3: Humanizer.** A text area with the current guide, Save, and "Restore the default" with a confirmation.
- [ ] **Step 4: History.** The last 50 runs: time, session, story, result or reason in plain words, voice, model, requests and cost.
- [ ] **Step 5: Verify in the browser.** Add `https://feeds.bbci.co.uk/news/world/rss.xml`: the warning quotes the BBC's rules. Add `https://globalvoices.org/feed/`: no warning. Then remove both.
- [ ] **Step 6:** Type-check and lint. **Commit** `feat(writer): topics, schedule, humanizer and history`

---

### Task 10: Editor: notes, cover warning and Humanize button

**Files:**
- Create: `lib/writer/humanize-post.ts`, `WriterNotesPanel.tsx` and `HumanizeDialog.tsx` in `app/admin/(shell)/editor/[id]/`; Test: `lib/writer/humanize-post.test.ts`
- Modify: `app/admin/(shell)/editor/[id]/page.tsx`, `app/admin/(shell)/posts/PostsClient.tsx`, `app/admin/writer-actions.ts`

**Interfaces:**
- Consumes: `Ai` (Task 5); `aiHabits`, `unsupportedNumbers` (Task 6).
- Produces: `protect(html): { html: string; kept: string[] }`, `restore(html, kept): string | null` (null when anything is missing), `humanizePost(o: { title: string; html: string; guide: string; ai: Ai }): Promise<{ html: string; before: Habits; after: Habits }>`, and the action `humanizePostAction(title, html)`.

- [ ] **Step 1: Write the failing tests.**

```ts
test("images, videos, tables, code, buttons and link addresses survive", () => {
  const { html, kept } = protect(POST);
  assert.ok(!/<img|<iframe|<table|<pre|https:\/\//.test(html));
  assert.equal(restore(html, kept), POST);
});
test("a missing piece is refused", () => { const p = protect(POST); assert.equal(restore(p.html.replace("[[KEEP-1]]", ""), p.kept), null); });
test("refuses a result with new numbers", ...);            // rejects with "changed a fact"
test("refuses a result with different headings", ...);     // same count and levels, in the same order
```

- [ ] **Step 2:** Run `npm test` (FAIL), implement, run again (PASS). Each use is recorded as a `WriterRun` with trigger `humanize`, so its cost counts in the month's total.
- [ ] **Step 3: Notes panel.** Only for writer drafts, above "Post settings": age of the news, voice, sources as links, and each warning as a line to check.
- [ ] **Step 4: Humanize button** beside Preview, for any post. The dialog shows old and new side by side with "Use this version" and "Keep the old one". Using it changes the editor content as an unsaved, undoable edit. It never saves by itself.
- [ ] **Step 5: Cover warning.** Publishing a writer draft with no cover image, from the editor or the Posts list, asks: "This post has no cover image. Publish it anyway?"
- [ ] **Step 6: Verify in the browser** on the test database, with one writer draft and one long old post that has images and links. **Commit** `feat(writer): editor notes, cover warning and Humanize button`

---

### Task 11: Real sources, trial articles and documentation

**Files:**
- Create: `scripts/check-sources.mts`
- Modify: `lib/writer/config.ts`, `CLAUDE.md`

- [ ] **Step 1: Write `scripts/check-sources.mts`.** For every default feed and search site, print: loads or not, stories in 24 and 72 hours, pages readable or not, and the robots verdict. Check them at the same time, but only one request at a time per site.
- [ ] **Step 2: Choose the lists.** Read each site's terms of use, not only robots.txt. Look for at least 3 more global sources that pass. Aim for 5 or more stories a day per topic. **Show the owner the final lists and get a yes.**
- [ ] **Step 3: Trial on the test database** with one free and one paid model. Use Write now for at least 5 articles across the three topics. Also try: a blocked source, a key with no credit placed first, a stopped server in the middle of a run, and search switched off.
- [ ] **Step 4: Measure.** On a production build, record peak memory during a session (target: under 100 MB extra), requests per article (5 to 7), cost, and free requests used according to `GET /api/v1/key`. Compare `aiHabits` of the 5 drafts with the existing posts. Expected: clearly lower.
- [ ] **Step 5: The owner reads the 5 drafts.** Adjust the default guide from their comments, and repeat until they are happy.
- [ ] **Step 6: Final checks.** `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, `node scripts/check-packages.mjs`, and the Task 1 SEO comparison. Expected: all pass, with no SEO differences.
- [ ] **Step 7: Update `CLAUDE.md`:** the writer's structure, the test command, the new environment variables, the source rule, and the first-publish date rule. Also document `check-packages`, `compare-seo`, the `overrides`, and that brand icons come from `components/shared/BrandIcons.tsx` because lucide-react 1.x has none. **Commit** `docs: document the AI writer`

---

## Going live (after this plan, with the owner)

0. The server runs Node 22.12 or newer, which `sanitize-html` 2.19 needs.
1. The owner sees `prisma/sql/2026-12-ai-writer.sql` and says yes before it runs on the live database.
2. The VPS move gets its own design and plan, including the `lib/indexnow.ts` fix.
3. On the VPS: set both secrets, run `scripts/check-sources.mts` again from there, and add the hourly cron line that calls `/api/writer/tick`.
4. The owner switches the writer on.
