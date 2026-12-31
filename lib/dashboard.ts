/** What the admin dashboard says about today. Pure, so the server and the browser can both use it. */
import { localDay, nextSession, sessionLabel } from "./writer/schedule.ts";

export type TodayRun = {
  id: string;
  slot: string;
  trigger: string;
  status: string;
  startedAt: Date;
  storyTitle: string | null;
  note: string | null;
  post: { id: string; title: string; published: boolean } | null;
};

export type SessionState = "draft" | "published" | "deleted" | "skipped" | "failed" | "working" | "waiting" | "due" | "missed" | "upcoming";

export type DaySession = {
  id: string;
  label: string;
  /** Hours since midnight where the owner is, such as 13.5. */
  hour: number;
  state: SessionState;
  title: string | null;
  postId: string | null;
  note: string | null;
};

export function hourOfDay(at: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(at);
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return part("hour") + part("minute") / 60;
}

/** 13.5 becomes "1:30 pm". */
export function clock(hour: number): string {
  const minutes = Math.floor(hour * 60 + 1e-6);
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

function stateOf(run: TodayRun): SessionState {
  if (run.status === "running") return "working";
  if (run.status !== "saved") return run.status as "waiting" | "skipped" | "failed";
  if (!run.post) return "deleted";
  return run.post.published ? "published" : "draft";
}

/** Today's sessions in order: the scheduled ones, and the articles started with Write now. */
export function todaysSessions(o: { now: Date; timeZone: string; hours: number[]; enabled: boolean; runs: TodayRun[] }): DaySession[] {
  const today = localDay(o.now, o.timeZone);
  const nowHour = hourOfDay(o.now, o.timeZone);
  const fromRun = (run: TodayRun, label: string, hour: number): DaySession => ({
    id: run.id, label, hour, state: stateOf(run), title: run.post?.title ?? run.storyTitle, postId: run.post?.id ?? null, note: run.note,
  });

  const scheduled = o.runs.filter((r) => r.trigger === "schedule" && r.slot.startsWith(`${today}#`));
  const runHour = (r: TodayRun) => Number(r.slot.split("#")[1]);
  const planned = o.enabled ? o.hours : scheduled.map(runHour);
  const slots = planned.map((hour): DaySession => {
    const label = sessionLabel(hour);
    const run = scheduled.find((r) => sessionLabel(runHour(r)) === label);
    if (run) return fromRun(run, label, hour);
    // The hourly call comes some time within the hour
    const state = hour > nowHour ? "upcoming" : nowHour - hour < 1 ? "due" : "missed";
    return { id: `slot-${hour}`, label, hour, state, title: null, postId: null, note: null };
  });
  const manual = o.runs
    .filter((r) => r.trigger === "manual" && localDay(r.startedAt, o.timeZone) === today)
    .map((r) => fromRun(r, "Write now", hourOfDay(r.startedAt, o.timeZone)));
  return [...slots, ...manual].sort((a, b) => a.hour - b.hour);
}

export type SessionTone = "done" | "now" | "soft";

const NEXT: SessionState[] = ["working", "waiting", "due", "upcoming"];
const WRITTEN: SessionState[] = ["draft", "published", "deleted"];

/**
 * How each of today's sessions looks: ink when its article is written, blue for the one at work or due next, and quiet
 * for the rest. A session that gave no article stays quiet, because its reason stands there in the warning colour.
 */
export function sessionTone(sessions: DaySession[]): SessionTone[] {
  const state = NEXT.find((wanted) => sessions.some((s) => s.state === wanted));
  const now = sessions.findIndex((s) => s.state === state);
  return sessions.map((s, i) => (i === now ? "now" : WRITTEN.includes(s.state) ? "done" : "soft"));
}

export function headline(drafts: number, enquiries = 0): string {
  if (enquiries > 0) return enquiries === 1 ? "1 person wants to work with you" : `${enquiries} people want to work with you`;
  if (drafts === 0) return "Nothing is waiting for you";
  return drafts === 1 ? "1 draft is waiting for you" : `${drafts} drafts are waiting for you`;
}

export type WriterFacts = {
  hasKey: boolean;
  keyWorks: boolean;
  hasModel: boolean;
  enabled: boolean;
  /** Drafts of the writer that nobody has published yet. */
  waiting: number;
  maxWaiting: number;
};

/** One line about the AI writer. `needsYou` is true when it cannot go on without the owner. */
export function writerLine(o: WriterFacts & { now: Date; timeZone: string; hours: number[]; sessions: DaySession[] }): { text: string; needsYou: boolean } {
  const needs = (text: string) => ({ text, needsYou: true });
  const fine = (text: string) => ({ text, needsYou: false });
  if (!o.hasKey) return needs("The AI writer still needs an OpenRouter key.");
  if (!o.hasModel) return needs("The AI writer still needs a model.");
  if (!o.keyWorks) return needs("The AI writer has no OpenRouter key that works.");
  if (o.sessions.some((s) => s.state === "working")) return fine("The AI writer is working on an article now.");
  if (!o.enabled) return fine("The AI writer is switched off.");
  if (o.waiting >= o.maxWaiting) return needs(`The AI writer has paused, because ${o.waiting} of its drafts are waiting.`);
  if (o.hours.length === 0) return fine("The AI writer has no sessions planned.");
  const next = nextSession(o.now, o.timeZone, o.hours);
  const tomorrow = next.hour <= hourOfDay(o.now, o.timeZone);
  return fine(`The next article is due ${tomorrow ? "tomorrow " : ""}at ${clock(next.hour)}.`);
}
