"use server";

import { formatDistanceToNow } from "date-fns";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkFeed, checkWebsite, type FeedCheck } from "@/lib/writer/check-source";
import { articleText } from "@/lib/writer/clean-html";
import { DEFAULT_GUIDE } from "@/lib/writer/guide";
import { finishHumanizeRun, readHumanizeRun, startHumanizeRun, type HumanizeJob } from "@/lib/writer/humanize-run";
import { listModels } from "@/lib/writer/models";
import type { ModelInfo } from "@/lib/writer/openrouter";
import type { RunState } from "@/lib/writer/pipeline";
import { finishRun, startManualRun } from "@/lib/writer/run";
import { nextSession, sessionLabel } from "@/lib/writer/schedule";
import { decryptSecret, encryptSecret } from "@/lib/writer/secrets";
import { feedAddress, readSites, scheduleProblem } from "@/lib/writer/settings-input";
import { ensureDefaults, OPEN_SESSIONS, SESSIONS } from "@/lib/writer/store";
import type { ActionResult } from "./actions";

/*
 * Server actions of the AI Writer page. Like the other admin actions, each one checks the
 * session itself. None of them ever returns an OpenRouter key, encrypted or not.
 */

const SESSION_EXPIRED = "Your session has expired. Please sign in again.";
const FAILED = "Something went wrong. Please try again.";
const MAX_BACKUPS = 2;
const PAGE = "/admin/writer";

const isDuplicate = (error: unknown) => (error as { code?: string } | null)?.code === "P2002";

async function isAdmin(): Promise<boolean> {
  const session = await getServerSession(authOptions);
  return Boolean(session?.user);
}

/** Runs a change, reloads the page's data, and turns unexpected errors into a plain message. */
async function change<T>(work: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> {
  if (!(await isAdmin())) return { ok: false, error: SESSION_EXPIRED };
  try {
    const result = await work();
    if (result.ok) revalidatePath(PAGE);
    return result;
  } catch (error) {
    console.error("AI Writer action failed:", error);
    return { ok: false, error: FAILED };
  }
}

const done = { ok: true as const, data: null };
const encryptionKey = () => process.env.WRITER_ENCRYPTION_KEY ?? "";

/* ─── Overview ─── */

export type KeyView = { id: string; label: string; last4: string; state: "in-use" | "ready" | "no-credit" | "limit-reached" | "invalid" | "unreadable" };
export type ModelView = { id: string; info: ModelInfo | null };
export type RunView = {
  id: string;
  status: string;
  step: string;
  note: string | null;
  postId: string | null;
  /** True while the server is working on it. */
  busy: boolean;
};

const RUN_COLUMNS = { id: true, status: true, step: true, note: true, postId: true, lockedUntil: true } as const;

function toRunView({ lockedUntil, ...run }: Omit<RunView, "busy"> & { lockedUntil: Date | null }): RunView {
  return { ...run, busy: lockedUntil !== null && lockedUntil > new Date() };
}

export async function getWriterOverview() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const settings = await ensureDefaults();
  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));

  const [keys, waiting, open, month, collected, models] = await Promise.all([
    prisma.writerKey.findMany({ orderBy: { position: "asc" } }),
    prisma.writerRun.findMany({
      where: { ...SESSIONS, firstPublishedAt: null, post: { published: false } },
      orderBy: { startedAt: "desc" },
      select: { slot: true, trigger: true, topicName: true, storyAt: true, sources: true, warnings: true, post: { select: { id: true, title: true } } },
    }),
    prisma.writerRun.findFirst({ where: OPEN_SESSIONS, orderBy: { startedAt: "asc" }, select: RUN_COLUMNS }),
    prisma.writerRun.aggregate({ where: { startedAt: { gte: monthStart } }, _sum: { costUsd: true } }),
    prisma.writerSource.aggregate({ _max: { lastOkAt: true } }),
    listModels(),
  ]);

  let inUse = false;
  const keyViews = keys.map((k): KeyView => {
    const view = { id: k.id, label: k.label, last4: k.last4 };
    if (decryptSecret(k.encrypted, encryptionKey()) === null) return { ...view, state: "unreadable" };
    if (k.status !== "ready") return { ...view, state: k.status as KeyView["state"] };
    const state = inUse ? "ready" : "in-use";
    inUse = true;
    return { ...view, state };
  });

  const view = (id: string): ModelView => ({ id, info: models.find((m) => m.id === id) ?? null });
  return {
    enabled: settings.enabled,
    searchEnabled: settings.searchEnabled,
    next: settings.sessionHours.length > 0 ? nextSession(now, settings.timeZone, settings.sessionHours) : null,
    monthCostUsd: month._sum.costUsd ?? 0,
    /** How long ago headlines were last collected. While the writer is on, that is every hour. */
    collected: collected._max.lastOkAt && formatDistanceToNow(collected._max.lastOkAt, { addSuffix: true }),
    drafts: waiting.flatMap((r) =>
      r.post
        ? [
            {
              postId: r.post.id,
              title: r.post.title,
              topic: r.topicName,
              session: r.trigger === "manual" ? "Write now" : sessionLabel(Number(r.slot.split("#")[1])),
              newsAgeHours: r.storyAt ? Math.max(0, Math.round((now.getTime() - r.storyAt.getTime()) / 3_600_000)) : null,
              sources: Array.isArray(r.sources) ? r.sources.length : 0,
              warnings: r.warnings.length,
            },
          ]
        : []
    ),
    keys: keyViews,
    mainModel: settings.mainModel ? view(settings.mainModel) : null,
    backupModels: settings.backupModels.map(view),
    /** False when OpenRouter's list could not be read, so nothing can be said about a model. */
    modelsKnown: models.length > 0,
    run: open && toRunView(open),
  };
}

/* ─── On, off and Write now ─── */

/** Why the writer cannot work yet, or null when it can. */
async function missingSetup(): Promise<string | null> {
  const [settings, keys] = await Promise.all([ensureDefaults(), prisma.writerKey.findMany({ select: { encrypted: true } })]);
  if (!keys.some((k) => decryptSecret(k.encrypted, encryptionKey()) !== null)) return "Add an OpenRouter key first.";
  if (!settings.mainModel) return "Choose a main model first.";
  return null;
}

/** `browserZone` becomes the time zone the first time, unless the owner has already chosen one. */
export async function setWriterEnabled(on: boolean, browserZone: string): Promise<ActionResult> {
  return change(async () => {
    const missing = on ? await missingSetup() : null;
    if (missing) return { ok: false, error: missing };
    const settings = await ensureDefaults();
    const firstTime = !settings.enabledAt && settings.timeZone === "UTC";
    const zoneIsFine = !scheduleProblem({ hours: [7], timeZone: browserZone, maxWaiting: 9 });
    await prisma.writerSettings.update({
      where: { id: "default" },
      data: on ? { enabled: true, enabledAt: new Date(), ...(firstTime && zoneIsFine && { timeZone: browserZone }) } : { enabled: false },
    });
    return done;
  });
}

/** The server works on after this returns, so closing the page does not stop the article. */
function workOn(id: string) {
  after(() => finishRun(id).catch((error) => console.error("AI writer: the session stopped", error)));
}

export async function startWriterRun(): Promise<ActionResult<{ id: string }>> {
  return change(async () => {
    const missing = await missingSetup();
    if (missing) return { ok: false, error: missing };
    const id = await startManualRun();
    workOn(id);
    return { ok: true, data: { id } };
  });
}

export async function continueWriterRun(id: string): Promise<ActionResult> {
  return change(async () => {
    workOn(id);
    return done;
  });
}

export async function getWriterRun(id: string): Promise<RunView | null> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const run = await prisma.writerRun.findUnique({ where: { id }, select: RUN_COLUMNS });
  return run && toRunView(run);
}

/* ─── The Humanize button in the post editor ─── */

/** Starts a rewrite of the text in the editor. Nothing is saved to the post. */
export async function startHumanize(title: string, html: string): Promise<ActionResult<{ id: string }>> {
  return change(async () => {
    if (articleText(html).split(/\s+/).length < 20) return { ok: false, error: "Write a few sentences first." };
    const missing = await missingSetup();
    if (missing) return { ok: false, error: `${missing} You can do that on the AI Writer page.` };
    const id = await startHumanizeRun(title.trim() || "Untitled post");
    after(() => finishHumanizeRun(id, { title, html }).catch((error) => console.error("Humanize stopped:", error)));
    return { ok: true, data: { id } };
  });
}

export async function getHumanized(id: string): Promise<HumanizeJob> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  return readHumanizeRun(id);
}

/* ─── Keys ─── */

export async function addWriterKey(label: string, secret: string): Promise<ActionResult> {
  return change(async () => {
    const key = secret.trim();
    const name = label.trim().slice(0, 60);
    if (!name) return { ok: false, error: "Give the key a name, such as Main key." };
    if (!/^[\x21-\x7e]{20,300}$/.test(key)) return { ok: false, error: "That does not look like an OpenRouter key. It starts with sk-or-." };
    if (encryptionKey().length < 32) {
      return { ok: false, error: "The server cannot protect keys yet. Set WRITER_ENCRYPTION_KEY (at least 32 characters) and restart the site." };
    }
    const existing = await prisma.writerKey.findMany({ orderBy: { position: "asc" } });
    const same = existing.find((k) => decryptSecret(k.encrypted, encryptionKey()) === key);
    if (same) return { ok: false, error: `This key is already on the list as "${same.label}".` };

    const answer = await fetch("https://openrouter.ai/api/v1/key", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    }).catch(() => null);
    if (answer?.status === 401 || answer?.status === 403) return { ok: false, error: "OpenRouter does not accept this key. Copy it again from openrouter.ai/keys." };
    if (!answer?.ok) return { ok: false, error: "Could not reach OpenRouter to check the key. Please try again." };

    await prisma.writerKey.create({
      data: { label: name, encrypted: encryptSecret(key, encryptionKey()), last4: key.slice(-4), position: (existing.at(-1)?.position ?? -1) + 1 },
    });
    return done;
  });
}

export async function moveWriterKey(id: string, direction: "up" | "down"): Promise<ActionResult> {
  return change(async () => {
    const keys = await prisma.writerKey.findMany({ orderBy: { position: "asc" }, select: { id: true } });
    const from = keys.findIndex((k) => k.id === id);
    const to = direction === "up" ? from - 1 : from + 1;
    if (from < 0 || !keys[to]) return done;
    [keys[from], keys[to]] = [keys[to], keys[from]];
    await prisma.$transaction(keys.map((k, position) => prisma.writerKey.update({ where: { id: k.id }, data: { position } })));
    return done;
  });
}

export async function retryWriterKey(id: string): Promise<ActionResult> {
  return change(async () => {
    await prisma.writerKey.updateMany({ where: { id }, data: { status: "ready", statusAt: null } });
    return done;
  });
}

export async function deleteWriterKey(id: string): Promise<ActionResult> {
  return change(async () => {
    await prisma.writerKey.deleteMany({ where: { id } });
    return done;
  });
}

/* ─── Models ─── */

export async function getWriterModels(): Promise<ModelInfo[]> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  return listModels();
}

export async function saveWriterModels(main: string, backups: string[]): Promise<ActionResult> {
  return change(async () => {
    const chosen = [main, ...backups];
    if (chosen.some((id) => typeof id !== "string" || !id)) return { ok: false, error: "Choose a model." };
    if (backups.length > MAX_BACKUPS) return { ok: false, error: `You can have up to ${MAX_BACKUPS} backup models.` };
    if (new Set(chosen).size !== chosen.length) return { ok: false, error: "Each model can only be chosen once." };
    // Only new choices are checked, so a model that has gone does not block changing another one
    const settings = await ensureDefaults();
    const before = [settings.mainModel, ...settings.backupModels];
    const models = await listModels();
    const unknown = chosen.find((id) => !before.includes(id) && !models.some((m) => m.id === id));
    if (unknown) return { ok: false, error: models.length > 0 ? "This model is no longer on OpenRouter. Choose another." : "Could not reach OpenRouter to check the model. Please try again." };
    await prisma.writerSettings.update({ where: { id: "default" }, data: { mainModel: main, backupModels: backups } });
    return done;
  });
}

export async function setWriterSearch(on: boolean): Promise<ActionResult> {
  return change(async () => {
    await ensureDefaults();
    await prisma.writerSettings.update({ where: { id: "default" }, data: { searchEnabled: on } });
    return done;
  });
}

/* ─── Topics and sources ─── */

const HISTORY_ROWS = 50;

/** Everything the other tabs show. */
export async function getWriterDetails() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const settings = await ensureDefaults();
  const [topics, runs, posts] = await Promise.all([
    prisma.writerTopic.findMany({ orderBy: { position: "asc" }, include: { sources: { orderBy: { name: "asc" } } } }),
    prisma.writerRun.findMany({
      orderBy: { startedAt: "desc" },
      take: HISTORY_ROWS,
      select: {
        id: true, slot: true, trigger: true, status: true, step: true, note: true, storyTitle: true, voice: true, modelsUsed: true,
        requests: true, costUsd: true, startedAt: true, state: true, post: { select: { id: true, title: true, published: true } },
      },
    }),
    prisma.post.findMany({ where: { category: { not: null } }, select: { category: true }, distinct: ["category"] }),
  ]);
  const when = new Intl.DateTimeFormat("en-GB", { timeZone: settings.timeZone, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  return {
    topics: topics.map((t) => ({
      id: t.id,
      name: t.name,
      postCategory: t.postCategory,
      enabled: t.enabled,
      searchSites: t.searchSites,
      sources: t.sources.map((s) => ({ id: s.id, name: s.name, feedUrl: s.feedUrl, enabled: s.enabled, read: s.lastOkAt !== null, failures: s.failures, lastError: s.lastError })),
    })),
    categories: [...new Set(posts.flatMap((p) => p.category?.trim() || []))].sort(),
    schedule: { hours: settings.sessionHours, timeZone: settings.timeZone, maxWaiting: settings.maxWaitingDrafts, isNew: !settings.enabledAt && settings.timeZone === "UTC" },
    guide: { text: settings.humanizerGuide ?? DEFAULT_GUIDE, isDefault: settings.humanizerGuide === null },
    history: runs.map((r) => ({
      id: r.id,
      when: when.format(r.startedAt),
      session: r.trigger === "humanize" ? "Humanize" : r.trigger === "manual" ? "Write now" : sessionLabel(Number(r.slot.split("#")[1])),
      status: r.status,
      step: r.step,
      note: r.note,
      story: r.post?.title ?? r.storyTitle,
      post: r.post && { id: r.post.id, published: r.post.published },
      voice: r.voice,
      models: r.modelsUsed,
      requests: r.requests,
      costUsd: r.costUsd,
      passedOver: (r.state as RunState).report?.tried ?? [],
    })),
  };
}

/**
 * Saves a topic. When a newly added search site has rules against AI, nothing is saved and the
 * rules come back, until the owner has read them and accepts.
 */
export async function saveWriterTopic(
  topic: { id: string | null; name: string; postCategory: string; searchSites: string },
  accepted: boolean
): Promise<ActionResult<{ rules: { site: string; lines: string[] }[] }>> {
  return change(async () => {
    const name = topic.name.trim().slice(0, 60);
    const postCategory = topic.postCategory.trim().slice(0, 60);
    if (!name) return { ok: false, error: "Give the topic a name." };
    if (!postCategory) return { ok: false, error: "Choose the blog category its articles go to." };
    const { sites, wrong } = readSites(topic.searchSites);
    if (wrong.length > 0) return { ok: false, error: `This is not a website name: ${wrong[0].slice(0, 80)}` };
    if (sites.length > 30) return { ok: false, error: "A topic can have up to 30 search sites." };

    const before = topic.id ? await prisma.writerTopic.findUnique({ where: { id: topic.id } }) : null;
    if (topic.id && !before) return { ok: false, error: "This topic no longer exists." };
    if (!accepted) {
      const added = sites.filter((s) => !before?.searchSites.includes(s));
      const checks = await Promise.all(added.map(async (site) => ({ site, check: await checkWebsite(site) })));
      const failed = checks.find((c) => !c.check.ok)?.check;
      if (failed && !failed.ok) return { ok: false, error: failed.error };
      const rules = checks.flatMap(({ site, check }) => (check.ok && check.rules.length > 0 ? [{ site, lines: check.rules }] : []));
      if (rules.length > 0) return { ok: true, data: { rules } };
    }

    const data = { name, postCategory, searchSites: sites };
    try {
      if (before) await prisma.writerTopic.update({ where: { id: before.id }, data });
      else await prisma.writerTopic.create({ data: { ...data, position: await prisma.writerTopic.count() } });
    } catch (error) {
      if (isDuplicate(error)) return { ok: false, error: `There is already a topic called "${name}".` };
      throw error;
    }
    return { ok: true, data: { rules: [] } };
  });
}

export async function setWriterTopicEnabled(id: string, on: boolean): Promise<ActionResult> {
  return change(async () => {
    await prisma.writerTopic.updateMany({ where: { id }, data: { enabled: on } });
    return done;
  });
}

export async function deleteWriterTopic(id: string): Promise<ActionResult> {
  return change(async () => {
    await prisma.writerTopic.deleteMany({ where: { id } });
    return done;
  });
}

/** Reads a feed and its site's rules, without saving anything. */
export async function checkWriterSource(feedUrl: string): Promise<ActionResult<Extract<FeedCheck, { ok: true }>>> {
  if (!(await isAdmin())) return { ok: false, error: SESSION_EXPIRED };
  const address = feedAddress(feedUrl);
  if (!address) return { ok: false, error: "This is not a web address." };
  const known = await prisma.writerSource.findUnique({ where: { feedUrl: address }, select: { topic: { select: { name: true } } } });
  if (known) return { ok: false, error: `This feed is already in the topic "${known.topic.name}".` };
  const check = await checkFeed(address);
  return check.ok ? { ok: true, data: check } : check;
}

export async function addWriterSource(source: { topicId: string; name: string; feedUrl: string }, accepted: boolean): Promise<ActionResult> {
  return change(async () => {
    const feedUrl = feedAddress(source.feedUrl);
    const name = source.name.trim().slice(0, 60);
    if (!feedUrl) return { ok: false, error: "This is not a web address." };
    if (!name) return { ok: false, error: "Give the feed a name." };
    if (!accepted) {
      const check = await checkFeed(feedUrl);
      if (!check.ok) return check;
      if (check.rules.length > 0) return { ok: false, error: "This site has rules against AI. Test the feed again to read them." };
    }
    try {
      await prisma.writerSource.create({ data: { topicId: source.topicId, name, feedUrl } });
    } catch (error) {
      if (isDuplicate(error)) return { ok: false, error: "This feed is already on the list." };
      throw error;
    }
    return done;
  });
}

export async function setWriterSourceEnabled(id: string, on: boolean): Promise<ActionResult> {
  return change(async () => {
    // Switching a feed on again gives it a fresh start
    await prisma.writerSource.updateMany({ where: { id }, data: { enabled: on, ...(on && { failures: 0, lastError: null }) } });
    return done;
  });
}

export async function deleteWriterSource(id: string): Promise<ActionResult> {
  return change(async () => {
    await prisma.writerSource.deleteMany({ where: { id } });
    return done;
  });
}

/* ─── Schedule and humanizer ─── */

export async function saveWriterSchedule(hours: number[], timeZone: string, maxWaiting: number): Promise<ActionResult> {
  return change(async () => {
    const problem = scheduleProblem({ hours, timeZone, maxWaiting });
    if (problem) return { ok: false, error: problem };
    await ensureDefaults();
    await prisma.writerSettings.update({ where: { id: "default" }, data: { sessionHours: [...hours].sort((a, b) => a - b), timeZone, maxWaitingDrafts: maxWaiting } });
    return done;
  });
}

/** Null restores the default guide. */
export async function saveHumanizerGuide(text: string | null): Promise<ActionResult> {
  return change(async () => {
    const guide = text?.replaceAll("\r\n", "\n").trim() ?? null;
    if (guide === "") return { ok: false, error: "The guide is empty. Write something, or restore the default." };
    if (guide && guide.length > 12_000) return { ok: false, error: "The guide is too long. Keep it under 12,000 characters." };
    await ensureDefaults();
    await prisma.writerSettings.update({ where: { id: "default" }, data: { humanizerGuide: guide === DEFAULT_GUIDE.trim() ? null : guide } });
    return done;
  });
}
