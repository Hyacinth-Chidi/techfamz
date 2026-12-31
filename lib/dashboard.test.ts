import { test } from "node:test";
import assert from "node:assert/strict";
import { clock, headline, hourOfDay, sessionTone, todaysSessions, writerLine, type SessionState, type TodayRun } from "./dashboard.ts";

const LAGOS = "Africa/Lagos"; // one hour ahead of UTC
const at = (time: string) => new Date(`2026-12-23T${time}Z`);
const run = (o: Partial<TodayRun>): TodayRun => ({
  id: "r", slot: "2026-12-23#7", trigger: "schedule", status: "saved", startedAt: at("06:10:00"), storyTitle: "Story", note: null,
  post: { id: "p", title: "Post title", published: false }, ...o,
});
const day = (o: { now?: Date; enabled?: boolean; hours?: number[]; runs?: TodayRun[] }) =>
  todaysSessions({ now: at("11:30:00"), timeZone: LAGOS, hours: [7, 13, 18], enabled: true, runs: [], ...o });
const states = (o: Parameters<typeof day>[0]) => day(o).map((s) => `${s.label} ${s.hour} ${s.state}`);

test("the hour of the day is the owner's, with minutes", () => {
  assert.equal(hourOfDay(at("11:30:00"), LAGOS), 12.5);
  assert.equal(hourOfDay(at("23:15:00"), LAGOS), 0.25);
});

test("times read like a clock", () => {
  assert.deepEqual([0, 7, 12, 13.5, 23.99].map(clock), ["12:00 am", "7:00 am", "12:00 pm", "1:30 pm", "11:59 pm"]);
});

test("a day shows what was written and what is still to come", () => {
  assert.deepEqual(states({ runs: [run({})] }), ["Morning 7 draft", "Afternoon 13 upcoming", "Evening 18 upcoming"]);
  const [morning] = day({ runs: [run({})] });
  assert.deepEqual([morning.title, morning.postId], ["Post title", "p"]);
});

test("a session says how it ended", () => {
  const state = (o: Partial<TodayRun>) => day({ runs: [run(o)] })[0].state;
  assert.equal(state({ post: { id: "p", title: "T", published: true } }), "published");
  assert.equal(state({ post: null }), "deleted");
  assert.equal(state({ status: "skipped", post: null }), "skipped");
  assert.equal(state({ status: "failed", post: null }), "failed");
  assert.equal(state({ status: "running", post: null }), "working");
  assert.equal(state({ status: "waiting", post: null }), "waiting");
});

test("a session whose hour has just come is due, and an older one was missed", () => {
  assert.deepEqual(states({ now: at("12:20:00") }), ["Morning 7 missed", "Afternoon 13 due", "Evening 18 upcoming"]);
});

test("a session stays in its part of the day when the owner moves its hour", () => {
  assert.deepEqual(states({ hours: [9, 13], runs: [run({})] }), ["Morning 9 draft", "Afternoon 13 upcoming"]);
});

test("articles from Write now stand at the time they were started", () => {
  const manual = run({ id: "m", slot: "manual:1", trigger: "manual", startedAt: at("09:30:00") });
  assert.deepEqual(states({ runs: [run({}), manual] }), ["Morning 7 draft", "Write now 10.5 draft", "Afternoon 13 upcoming", "Evening 18 upcoming"]);
});

test("yesterday's sessions are not part of today", () => {
  const evening = run({ slot: "2026-12-22#18", startedAt: at("00:10:00") });
  const manual = run({ slot: "manual:1", trigger: "manual", startedAt: new Date("2026-12-22T22:30:00Z") });
  assert.deepEqual(states({ runs: [evening, manual] }), ["Morning 7 missed", "Afternoon 13 upcoming", "Evening 18 upcoming"]);
});

test("a writer that is off shows only what it wrote", () => {
  assert.deepEqual(states({ enabled: false, runs: [run({})] }), ["Morning 7 draft"]);
  assert.deepEqual(states({ enabled: false }), []);
});

test("the headline counts what is waiting", () => {
  assert.equal(headline(0), "Nothing is waiting for you");
  assert.equal(headline(1), "1 draft is waiting for you");
  assert.equal(headline(4), "4 drafts are waiting for you");
});

test("one line says what the writer is doing, or what it needs", () => {
  const base = { hasKey: true, keyWorks: true, hasModel: true, enabled: true, waiting: 2, maxWaiting: 9, now: at("11:30:00"), timeZone: LAGOS, hours: [7, 13, 18], sessions: day({}) };
  assert.deepEqual(writerLine(base), { text: "The next article is due at 1:00 pm.", needsYou: false });
  assert.equal(writerLine({ ...base, now: at("18:30:00") }).text, "The next article is due tomorrow at 7:00 am.");
  assert.equal(writerLine({ ...base, sessions: day({ runs: [run({ status: "running", post: null })] }) }).text, "The AI writer is working on an article now.");
  assert.deepEqual(writerLine({ ...base, waiting: 9 }), { text: "The AI writer has paused, because 9 of its drafts are waiting.", needsYou: true });
  assert.deepEqual(writerLine({ ...base, keyWorks: false }), { text: "The AI writer has no OpenRouter key that works.", needsYou: true });
  assert.deepEqual(writerLine({ ...base, enabled: false }), { text: "The AI writer is switched off.", needsYou: false });
  assert.deepEqual(writerLine({ ...base, enabled: false, hasKey: false }), { text: "The AI writer still needs an OpenRouter key.", needsYou: true });
  assert.deepEqual(writerLine({ ...base, enabled: false, hasModel: false }), { text: "The AI writer still needs a model.", needsYou: true });
});

const tones = (...states: SessionState[]) =>
  sessionTone(states.map((state, i) => ({ id: String(i), label: "Morning", hour: i, state, title: null, postId: null, note: null })));

test("the next session is blue, and later ones are quiet", () => {
  assert.deepEqual(tones("upcoming", "upcoming", "upcoming"), ["now", "soft", "soft"]);
  assert.deepEqual(tones("draft", "due", "upcoming"), ["done", "now", "soft"]);
});

test("while an article is being written, only that one is blue", () => {
  assert.deepEqual(tones("due", "working", "upcoming"), ["soft", "now", "soft"]);
});

test("an article that waits to go on is blue before the ones that have not started", () => {
  assert.deepEqual(tones("waiting", "upcoming"), ["now", "soft"]);
});

test("a day with every article written has nothing blue", () => {
  assert.deepEqual(tones("published", "draft", "deleted"), ["done", "done", "done"]);
});

test("sessions that gave no article stay quiet, so their reason can be read", () => {
  assert.deepEqual(tones("missed", "skipped", "failed"), ["soft", "soft", "soft"]);
});

test("a day without sessions has no tones", () => {
  assert.deepEqual(tones(), []);
});

test("new enquiries come before drafts in the headline", () => {
  assert.equal(headline(4, 1), "1 person wants to work with you");
  assert.equal(headline(0, 3), "3 people want to work with you");
});
