"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { listModels } from "@/lib/writer/models";
import type { ModelInfo } from "@/lib/writer/openrouter";
import { finishRun, startManualRun } from "@/lib/writer/run";
import { nextSession, sessionLabel } from "@/lib/writer/schedule";
import { decryptSecret, encryptSecret } from "@/lib/writer/secrets";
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

  const [keys, waiting, open, month, models] = await Promise.all([
    prisma.writerKey.findMany({ orderBy: { position: "asc" } }),
    prisma.writerRun.findMany({
      where: { ...SESSIONS, firstPublishedAt: null, post: { published: false } },
      orderBy: { startedAt: "desc" },
      select: { slot: true, trigger: true, topicName: true, storyAt: true, sources: true, warnings: true, post: { select: { id: true, title: true } } },
    }),
    prisma.writerRun.findFirst({ where: OPEN_SESSIONS, orderBy: { startedAt: "asc" }, select: RUN_COLUMNS }),
    prisma.writerRun.aggregate({ where: { startedAt: { gte: monthStart } }, _sum: { costUsd: true } }),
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

export async function setWriterEnabled(on: boolean): Promise<ActionResult> {
  return change(async () => {
    const missing = on ? await missingSetup() : null;
    if (missing) return { ok: false, error: missing };
    await prisma.writerSettings.update({ where: { id: "default" }, data: on ? { enabled: true, enabledAt: new Date() } : { enabled: false } });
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
