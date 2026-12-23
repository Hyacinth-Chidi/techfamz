/** Humanize as a job on the server. It can take minutes, so the editor starts it and looks for the result. */
import { randomUUID } from "node:crypto";
import { prisma } from "../prisma.ts";
import { DEFAULT_GUIDE } from "./guide.ts";
import { humanizePost, type Humanized } from "./humanize-post.ts";
import { AiFailError, AiWaitError } from "./openrouter.ts";
import { counted } from "./pipeline.ts";
import { createWriterAi } from "./run.ts";
import { ensureDefaults } from "./store.ts";

/** Two answers from a slow model fit in this. After it, the server must have stopped. */
const LOCK_MS = 10 * 60_000;
/** Long enough for the editor to fetch the result. */
const KEEP_RESULT_MS = 60 * 60_000;

export type HumanizeJob = { status: "working" } | { status: "ready"; result: Humanized } | { status: "failed"; error: string };

export async function startHumanizeRun(title: string): Promise<string> {
  const now = Date.now();
  // The old results are whole articles, and nobody will ask for them again
  await prisma.writerRun.updateMany({ where: { trigger: "humanize", finishedAt: { lt: new Date(now - KEEP_RESULT_MS) } }, data: { state: {} } });
  const run = await prisma.writerRun.create({
    data: { slot: `humanize:${randomUUID()}`, trigger: "humanize", step: "humanize", storyTitle: title.slice(0, 300), lockedUntil: new Date(now + LOCK_MS) },
    select: { id: true },
  });
  return run.id;
}

export async function finishHumanizeRun(id: string, post: { title: string; html: string }): Promise<void> {
  const used = { requests: 0, costUsd: 0, modelsUsed: [] as string[] };
  let outcome: { status: "saved" | "failed"; note?: string; state?: object };
  try {
    const settings = await ensureDefaults();
    const guide = settings.humanizerGuide?.trim() || DEFAULT_GUIDE;
    outcome = { status: "saved", state: await humanizePost({ ...post, guide, ai: counted(used, await createWriterAi()) }) };
  } catch (error) {
    const known = error instanceof AiFailError || error instanceof AiWaitError;
    if (!known) console.error("Humanize failed:", error);
    outcome = { status: "failed", note: known ? error.message : "Something went wrong on the server. Your post was not changed." };
  }
  await prisma.writerRun.update({ where: { id }, data: { ...outcome, ...used, lockedUntil: null, finishedAt: new Date() } });
}

export async function readHumanizeRun(id: string): Promise<HumanizeJob> {
  const run = await prisma.writerRun.findFirst({ where: { id, trigger: "humanize" }, select: { status: true, note: true, state: true, lockedUntil: true } });
  if (run?.status === "saved" && "html" in (run.state as object)) return { status: "ready", result: run.state as unknown as Humanized };
  if (run?.status === "running" && run.lockedUntil && run.lockedUntil > new Date()) return { status: "working" };
  return { status: "failed", error: run?.note ?? "The server stopped before it was done. Please try again." };
}
