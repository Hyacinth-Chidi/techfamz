/** The writer's side of the database. */
import { prisma } from "../prisma.ts";
import { DEFAULT_SETTINGS, DEFAULT_TOPICS, LIMITS } from "./config.ts";
import type { PipelineStore } from "./pipeline.ts";
import { localDay } from "./schedule.ts";

const DAY = 24 * 3_600_000;

/** Runs that write an article. The others only humanize an existing post. */
export const SESSIONS = { trigger: { in: ["schedule", "manual"] } };
export const OPEN_SESSIONS = { ...SESSIONS, status: { in: ["running", "waiting"] } };

/** The settings, created with the starting topics the first time. Topics the owner deletes stay deleted. */
export async function ensureDefaults() {
  const find = () => prisma.writerSettings.findUnique({ where: { id: "default" } });
  const found = await find();
  if (found) return found;
  try {
    const [settings] = await prisma.$transaction([
      prisma.writerSettings.create({ data: { id: "default", ...DEFAULT_SETTINGS } }),
      ...DEFAULT_TOPICS.map((t, position) =>
        prisma.writerTopic.create({
          data: {
            name: t.name,
            postCategory: t.postCategory,
            searchSites: t.searchSites,
            position,
            sources: { create: t.feeds.map((f) => ({ name: f.name, feedUrl: f.url })) },
          },
        })
      ),
    ]);
    return settings;
  } catch (error) {
    // Another call may have created them at the same moment
    const settings = await find();
    if (settings) return settings;
    throw error;
  }
}

export function createStore(runId: string, timeZone: string): PipelineStore {
  return {
    async headlinesSince(since) {
      const rows = await prisma.writerHeadline.findMany({
        where: { publishedAt: { gte: since }, source: { enabled: true, topic: { enabled: true } } },
        orderBy: { publishedAt: "desc" },
        include: { source: { select: { topicId: true } } },
      });
      return rows.map((h) => ({
        id: h.id, topicId: h.source.topicId, title: h.title, summary: h.summary, url: h.url, publishedAt: h.publishedAt, fullText: h.fullText,
      }));
    },

    /** Sessions that wrote nothing do not count, so their headlines are offered again. */
    async lastSessionAt() {
      const last = await prisma.writerRun.findFirst({
        where: { ...SESSIONS, status: "saved", id: { not: runId } },
        orderBy: { startedAt: "desc" },
        select: { startedAt: true },
      });
      return last?.startedAt ?? null;
    },

    async coveredTitles(since) {
      const [posts, runs] = await Promise.all([
        prisma.post.findMany({ where: { createdAt: { gte: since } }, select: { title: true }, orderBy: { createdAt: "desc" } }),
        prisma.writerRun.findMany({
          where: { ...SESSIONS, status: "saved", startedAt: { gte: since }, storyTitle: { not: null }, id: { not: runId } },
          select: { storyTitle: true },
          orderBy: { startedAt: "desc" },
        }),
      ]);
      return [...new Set([...runs.map((r) => r.storyTitle ?? ""), ...posts.map((p) => p.title)])];
    },

    topics: () =>
      prisma.writerTopic.findMany({
        where: { enabled: true },
        orderBy: { position: "asc" },
        select: { id: true, name: true, postCategory: true, searchSites: true },
      }),

    async topicIdsWrittenToday() {
      const now = new Date();
      const runs = await prisma.writerRun.findMany({
        where: { ...SESSIONS, status: "saved", startedAt: { gte: new Date(now.getTime() - DAY) }, id: { not: runId } },
        select: { topicId: true, startedAt: true },
      });
      const today = localDay(now, timeZone);
      return runs.flatMap((r) => (r.topicId && localDay(r.startedAt, timeZone) === today ? [r.topicId] : []));
    },

    waitingDrafts,

    slugExists: async (slug) => (await prisma.post.count({ where: { slug } })) > 0,

    async createDraft(d) {
      // The step may run again after a crash, and must not leave a second copy
      const run = await prisma.writerRun.findUnique({ where: { id: runId }, select: { postId: true } });
      if (run?.postId) return run.postId;
      const author = await prisma.user.findFirst({ orderBy: { createdAt: "asc" }, select: { id: true } });
      if (!author) throw new Error("There is no admin user to own the draft");
      const post = await prisma.post.create({
        data: {
          title: d.title,
          slug: d.slug,
          excerpt: d.excerpt,
          content: d.html,
          category: d.category,
          published: false,
          author: { connect: author },
          writerRun: { connect: { id: runId } },
        },
        select: { id: true },
      });
      return post.id;
    },
  };
}

/** Drafts from the writer that have never been published. */
export function waitingDrafts(): Promise<number> {
  return prisma.writerRun.count({ where: { ...SESSIONS, firstPublishedAt: null, post: { published: false } } });
}

export async function deleteOldHeadlines(now: Date) {
  await prisma.writerHeadline.deleteMany({ where: { publishedAt: { lt: new Date(now.getTime() - LIMITS.headlineDays * DAY) } } });
}
