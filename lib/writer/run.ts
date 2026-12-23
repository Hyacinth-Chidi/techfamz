/** Runs the writer: collects headlines, starts sessions and takes them step by step. */
import { randomUUID } from "node:crypto";
import { prisma } from "../prisma.ts";
import { LIMITS } from "./config.ts";
import { extractArticle } from "./extract.ts";
import { parseFeed } from "./feeds.ts";
import { DEFAULT_GUIDE } from "./guide.ts";
import { listModels } from "./models.ts";
import { createAi, type Ai, type KeyStatus } from "./openrouter.ts";
import { advance, type Deps, type Run, type RunState, type Step } from "./pipeline.ts";
import { mayUse, readRobots } from "./robots.ts";
import { fetchPublic } from "./safe-fetch.ts";
import { dueSlot } from "./schedule.ts";
import { decryptSecret } from "./secrets.ts";
import { createStore, deleteOldHeadlines, ensureDefaults, OPEN_SESSIONS, SESSIONS } from "./store.ts";
import type { Source } from "./types.ts";

const HOUR = 3_600_000;
/** Longer than any step can take, so a lock only runs out when the server stopped in the middle. */
const LOCK_MS = 10 * 60_000;
/** News older than this is not worth finishing an article about. */
const STALE_MS = 24 * HOUR;

type Row = Awaited<ReturnType<typeof prisma.writerRun.findUniqueOrThrow>>;
type Collect = () => Promise<void>;

const unlocked = () => ({ OR: [{ lockedUntil: null }, { lockedUntil: { lt: new Date() } }] });

/* ─── Headlines ─── */

/** Reads every active feed, one at a time to keep memory low. */
export async function collectHeadlines(): Promise<void> {
  const feeds = await prisma.writerSource.findMany({ where: { enabled: true, topic: { enabled: true } }, select: { id: true, feedUrl: true } });
  for (const feed of feeds) {
    const now = new Date();
    try {
      const page = await fetchPublic(feed.feedUrl, { maxBytes: 8_000_000 });
      if (page.status !== 200) throw new Error(`The site answered with HTTP ${page.status}`);
      const oldest = now.getTime() - LIMITS.headlineDays * 24 * HOUR;
      const items = (await parseFeed(page.body, feed.feedUrl, now)).filter((h) => h.publishedAt.getTime() >= oldest);
      await prisma.writerHeadline.createMany({ data: items.map((h) => ({ ...h, sourceId: feed.id })), skipDuplicates: true });
      await prisma.writerSource.updateMany({ where: { id: feed.id }, data: { lastOkAt: now, lastError: null, failures: 0 } });
    } catch (error) {
      const lastError = (error instanceof Error ? error.message : String(error)).slice(0, 300);
      await prisma.writerSource.updateMany({ where: { id: feed.id }, data: { lastError, failures: { increment: 1 } } });
    }
  }
  await deleteOldHeadlines(new Date());
}

/* ─── What a step needs ─── */

const hostOf = (address: string) => (URL.canParse(address) ? new URL(address).hostname : address).toLowerCase().replace(/^www\./, "");

/** Reads pages that the site allows. The owner's own sites were checked when they were added. */
function createPageReader(ownSites: string[]): Deps["readPage"] {
  const rules = new Map<string, string | null>();

  async function allowed(address: string): Promise<boolean> {
    const { origin, hostname, pathname, search } = new URL(address);
    if (!rules.has(origin)) {
      const answer = await fetchPublic(`${origin}/robots.txt`, { maxBytes: 600_000 }).catch(() => null);
      // No robots.txt means no rules. A site in trouble cannot be asked, so it is left alone
      const missing = answer !== null && answer.status >= 400 && answer.status < 500;
      rules.set(origin, answer?.status === 200 ? answer.body : missing ? "" : null);
    }
    const txt = rules.get(origin);
    if (typeof txt !== "string") return false;
    const host = hostOf(hostname);
    return mayUse(readRobots(txt, pathname + search), ownSites.some((site) => host === site || host.endsWith(`.${site}`)));
  }

  return async (address): Promise<Source | null> => {
    try {
      if (!(await allowed(address))) return null;
      const page = await fetchPublic(address);
      if (page.status !== 200) return null;
      // The page may have moved to another site, with its own rules
      if (new URL(page.url).origin !== new URL(address).origin && !(await allowed(page.url))) return null;
      return { url: page.url, site: hostOf(page.url), ...extractArticle(page.body) };
    } catch {
      return null;
    }
  };
}

/** The owner's keys and models. Also used by the Humanize button. */
export async function createWriterAi(needsSearch = false): Promise<Ai> {
  const [settings, rows] = await Promise.all([ensureDefaults(), prisma.writerKey.findMany({ orderBy: { position: "asc" } })]);
  const models = [settings.mainModel, ...settings.backupModels].filter((m): m is string => Boolean(m));
  const known = needsSearch ? await listModels() : [];
  return createAi({
    keys: rows.flatMap((k) => {
      const secret = decryptSecret(k.encrypted, process.env.WRITER_ENCRYPTION_KEY ?? "");
      return secret ? [{ id: k.id, secret, status: k.status as KeyStatus, statusAt: k.statusAt }] : [];
    }),
    models,
    // When OpenRouter's list cannot be read, try them all
    searchModels: known.length > 0 ? models.filter((id) => known.find((m) => m.id === id)?.canSearch) : models,
    onKeyStatus: async (id, status) => void (await prisma.writerKey.updateMany({ where: { id }, data: { status, statusAt: new Date() } })),
  });
}

async function createDeps(run: Run, collect: Collect): Promise<Deps> {
  const settings = await ensureDefaults();
  const topics = await prisma.writerTopic.findMany({ select: { searchSites: true, sources: { select: { feedUrl: true } } } });
  const ownSites = topics.flatMap((t) => [...t.searchSites, ...t.sources.map((s) => s.feedUrl)]).map(hostOf);
  return {
    store: createStore(run.id, settings.timeZone),
    ai: await createWriterAi(run.step === "research"),
    collect,
    readPage: createPageReader(ownSites),
    guide: settings.humanizerGuide?.trim() || DEFAULT_GUIDE,
    maxWaiting: settings.maxWaitingDrafts,
    searchEnabled: settings.searchEnabled,
    now: () => new Date(),
  };
}

/* ─── Sessions ─── */

function toRun(row: Row): Run {
  return {
    id: row.id,
    slot: row.slot,
    trigger: row.trigger as Run["trigger"],
    status: row.status as Run["status"],
    step: row.step as Step,
    state: row.state as unknown as RunState,
    attempts: row.attempts,
    requests: row.requests,
    costUsd: row.costUsd,
    modelsUsed: row.modelsUsed,
    warnings: row.warnings,
    note: row.note,
    postId: row.postId,
  };
}

async function toColumns(run: Run) {
  const { chosen, sources } = run.state;
  const topic = chosen && (await prisma.writerTopic.findUnique({ where: { id: chosen.topicId }, select: { name: true } }));
  const ended = run.status !== "running" && run.status !== "waiting";
  return {
    status: run.status,
    step: run.step,
    state: (ended ? {} : run.state) as object,
    attempts: run.attempts,
    requests: run.requests,
    costUsd: run.costUsd,
    modelsUsed: run.modelsUsed,
    warnings: run.warnings,
    note: run.note,
    ...(ended && { finishedAt: new Date() }),
    // Kept in their own columns, because the state is emptied at the end
    ...(chosen && { topicId: chosen.topicId, topicName: topic?.name, storyTitle: chosen.title, storyAt: new Date(chosen.publishedAt), voice: chosen.voice }),
    ...(sources && { sources: sources.map(({ url, site, title }) => ({ url, site, title })) }),
  };
}

/** One step under the run's lock, or null when another call is busy with it or it has ended. */
async function takeStep(id: string, collect: Collect): Promise<Run | null> {
  const lockedUntil = new Date(Date.now() + LOCK_MS);
  const mine = { id, lockedUntil };
  const { count } = await prisma.writerRun.updateMany({ where: { id, ...OPEN_SESSIONS, ...unlocked() }, data: { lockedUntil } });
  if (count !== 1) return null;
  try {
    const run = toRun(await prisma.writerRun.findUniqueOrThrow({ where: { id } }));
    const next = await advance(run, await createDeps(run, collect));
    // Only while the lock is still ours, so a step that took far too long cannot undo newer work
    await prisma.writerRun.updateMany({ where: mine, data: { ...(await toColumns(next)), lockedUntil: null } });
    return next;
  } catch (error) {
    await prisma.writerRun.updateMany({ where: mine, data: { lockedUntil: null } });
    throw error;
  }
}

export async function advanceRun(id: string): Promise<Run> {
  return (await takeStep(id, collectHeadlines)) ?? toRun(await prisma.writerRun.findUniqueOrThrow({ where: { id, ...SESSIONS } }));
}

/** Goes on until the session ends, has to wait, or a step fails. The next hourly call tries again. */
async function finish(id: string, collect: Collect) {
  let run: Run | null;
  do run = await takeStep(id, collect);
  while (run?.status === "running" && run.attempts === 0);
}

/** Starts a session, or returns the one that is already open. Null when this slot has had its session. */
async function openSession(slot: string, trigger: "schedule" | "manual"): Promise<string | null> {
  return prisma.$transaction(async (tx) => {
    // Calls at the same moment go through here one by one, so two sessions are never open
    await tx.$queryRaw`SELECT id FROM "WriterSettings" WHERE id = 'default' FOR UPDATE`;
    const open = await tx.writerRun.findFirst({ where: OPEN_SESSIONS, orderBy: { startedAt: "asc" }, select: { id: true } });
    if (open) return open.id;
    if (await tx.writerRun.findUnique({ where: { slot }, select: { id: true } })) return null;
    return (await tx.writerRun.create({ data: { slot, trigger, step: "collect" }, select: { id: true } })).id;
  });
}

export async function startManualRun(): Promise<string> {
  await ensureDefaults();
  const id = await openSession(`manual:${randomUUID()}`, "manual");
  if (!id) throw new Error("The session could not be started");
  return id;
}

/** Closes sessions that are no longer worth finishing, unless a call is busy with them. */
async function closeSessions(which: object, note: string) {
  await prisma.writerRun.updateMany({
    where: { AND: [OPEN_SESSIONS, unlocked(), which] },
    data: { status: "skipped", note, state: {}, finishedAt: new Date() },
  });
}

/** The hourly call. */
export async function tick(): Promise<void> {
  const settings = await ensureDefaults();
  const now = new Date();
  await closeSessions({ startedAt: { lt: new Date(now.getTime() - STALE_MS) } }, "It waited too long, so the news was old");

  if (!settings.enabled || !settings.enabledAt) {
    const manual = await prisma.writerRun.findFirst({ where: { ...OPEN_SESSIONS, trigger: "manual" }, select: { id: true } });
    if (manual) await finish(manual.id, collectHeadlines);
    return;
  }

  await collectHeadlines();
  const collected = async () => {};
  const recent = await prisma.writerRun.findMany({
    where: { trigger: "schedule", startedAt: { gte: new Date(now.getTime() - 3 * 24 * HOUR) } },
    select: { slot: true },
  });
  const slot = dueSlot({ now, timeZone: settings.timeZone, hours: settings.sessionHours, enabledAt: settings.enabledAt, doneSlots: recent.map((r) => r.slot) });
  if (slot) await closeSessions({ trigger: "schedule", slot: { not: slot } }, "The next session's time came first");

  const open = await prisma.writerRun.findFirst({ where: OPEN_SESSIONS, orderBy: { startedAt: "asc" }, select: { id: true } });
  if (open) await finish(open.id, collected);
  if (!slot) return;
  const id = await openSession(slot, "schedule");
  if (id && id !== open?.id) await finish(id, collected);
}
