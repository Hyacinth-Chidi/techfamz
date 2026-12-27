import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { TodayBand } from "@/components/admin/dashboard/TodayBand";
import { Totals } from "@/components/admin/dashboard/Totals";
import { EmptyState, Panel, StatusBadge } from "@/components/admin/AdminUI";
import { Cover } from "@/components/brand/Cover";
import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SETTINGS } from "@/lib/writer/config";
import { hasWorkingKey } from "@/lib/writer/secrets";
import { SESSIONS, waitingDrafts } from "@/lib/writer/store";
import { newsAge, plural } from "./writer/format";

export const dynamic = "force-dynamic";

const HOUR = 3_600_000;
/** After this, a draft about the news is probably too old to publish. */
const OLD_NEWS_HOURS = 24;

const ago = (date: Date) => formatDistanceToNow(date, { addSuffix: true });
const isOnCloudinary = (url: string) => url.startsWith("https://res.cloudinary.com/");

async function loadDashboard() {
  const now = new Date();
  const [
    settings, keys, runs, writerDrafts,
    drafts, draftCount, postCount, views, topPosts,
    developerCount, developers,
    commentCount, hiddenCount, comments,
    openJobs, jobCount,
  ] = await Promise.all([
    prisma.writerSettings.findUnique({ where: { id: "default" } }),
    prisma.writerKey.findMany({ select: { status: true, encrypted: true } }),
    prisma.writerRun.findMany({
      where: { ...SESSIONS, startedAt: { gte: new Date(now.getTime() - 48 * HOUR) } },
      orderBy: { startedAt: "asc" },
      select: { id: true, slot: true, trigger: true, status: true, startedAt: true, storyTitle: true, note: true, post: { select: { id: true, title: true, published: true } } },
    }),
    waitingDrafts(),
    prisma.post.findMany({
      where: { published: false },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, title: true, coverImage: true, category: true, updatedAt: true, writerRun: { select: { storyAt: true, warnings: true } } },
    }),
    prisma.post.count({ where: { published: false } }),
    prisma.post.count({ where: { published: true } }),
    prisma.post.aggregate({ where: { published: true }, _sum: { views: true } }),
    prisma.post.findMany({ where: { published: true }, orderBy: { views: "desc" }, take: 5, select: { id: true, title: true, views: true, coverImage: true } }),
    prisma.developer.count(),
    prisma.developer.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, fullName: true, tid: true, role: true, country: true, createdAt: true } }),
    prisma.comment.count(),
    prisma.comment.count({ where: { isHidden: true } }),
    prisma.comment.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, content: true, isHidden: true, createdAt: true, post: { select: { title: true } } },
    }),
    prisma.job.count({ where: { published: true } }),
    prisma.job.count(),
  ]);

  const totals = [
    { label: "Post views", href: "/admin/analytics", total: views._sum.views ?? 0, hint: `on ${plural(postCount, "post")}` },
    { label: "Published posts", href: "/admin/posts", total: postCount, hint: draftCount > 0 ? plural(draftCount, "draft") : "No drafts" },
    { label: "TID holders", href: "/admin/developers", total: developerCount },
    { label: "Comments", href: "/admin/comments", total: commentCount, hint: hiddenCount > 0 ? `${hiddenCount} hidden` : "None hidden" },
    { label: "Open jobs", href: "/admin/jobs", total: openJobs, hint: jobCount > openJobs ? `${jobCount - openJobs} unpublished` : "All published" },
  ];
  return { now, settings, keys, runs, writerDrafts, drafts, draftCount, topPosts, developers, comments, totals };
}

type Dashboard = Awaited<ReturnType<typeof loadDashboard>>;

export default async function AdminDashboard() {
  const d = await loadDashboard();
  return (
    <>
      <TodayBand
        readAt={d.now}
        timeZone={d.settings?.enabledAt ? d.settings.timeZone : null}
        hours={d.settings?.sessionHours ?? DEFAULT_SETTINGS.sessionHours}
        runs={d.runs}
        drafts={d.draftCount}
        newestDraftId={d.drafts[0]?.id ?? null}
        writer={{
          hasKey: d.keys.length > 0,
          keyWorks: hasWorkingKey(d.keys, process.env.WRITER_ENCRYPTION_KEY ?? ""),
          hasModel: Boolean(d.settings?.mainModel),
          enabled: d.settings?.enabled ?? false,
          waiting: d.writerDrafts,
          maxWaiting: d.settings?.maxWaitingDrafts ?? 9,
        }}
      />

      <div className="grid items-start gap-11 xl:grid-cols-[1.7fr_1fr]">
        <div className="grid min-w-0 gap-11">
          <Drafts drafts={d.drafts} count={d.draftCount} now={d.now} />
          <MostRead posts={d.topPosts} />
          <Comments comments={d.comments} />
        </div>
        <div className="grid min-w-0 gap-11 md:grid-cols-2 xl:grid-cols-1">
          <Totals rows={d.totals} />
          <NewestMembers developers={d.developers} />
        </div>
      </div>
    </>
  );
}

const ROW = "group flex items-center gap-[18px] py-3.5 focus-visible:-outline-offset-2";

/* ─── Drafts ─── */

function Drafts({ drafts, count, now }: { drafts: Dashboard["drafts"]; count: number; now: Date }) {
  return (
    <Panel title="Your drafts" action={{ label: count > drafts.length ? `All ${count}` : "All posts", href: "/admin/posts" }}>
      {drafts.length === 0 ? (
        <EmptyState
          title="No drafts"
          description="Articles from the AI writer and your own unfinished posts wait here."
          action={
            <Button asChild variant="outline">
              <Link href="/admin/editor/new">Write a post</Link>
            </Button>
          }
        />
      ) : (
        <ul className="rows">
          {drafts.map((draft) => {
            const hours = draft.writerRun?.storyAt ? Math.max(0, Math.round((now.getTime() - draft.writerRun.storyAt.getTime()) / HOUR)) : null;
            const age = hours === null ? null : newsAge(hours);
            const toCheck = draft.writerRun?.warnings.length ?? 0;
            return (
              <li key={draft.id}>
                <Link href={`/admin/editor/${draft.id}`} className={ROW}>
                  {draft.coverImage ? (
                    <Picture url={draft.coverImage} />
                  ) : (
                    <span className="grid aspect-video w-[86px] shrink-0 place-items-center border-[1.5px] border-dashed border-border-glass-hover text-[0.8125rem] text-text-muted sm:w-[118px] sm:text-sm">
                      Add image
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="title-link line-clamp-2 text-[1.03125rem] leading-snug font-[650] text-text-primary">{draft.title}</span>
                    <span className="mt-1 flex flex-wrap gap-x-3.5 text-sm text-text-muted">
                      {draft.category && <span>{draft.category}</span>}
                      {age ? (
                        <span className={hours !== null && hours >= OLD_NEWS_HOURS ? "font-[650] text-warn" : undefined}>{age.charAt(0).toUpperCase() + age.slice(1)}</span>
                      ) : (
                        <span>Edited {ago(draft.updatedAt)}</span>
                      )}
                      {toCheck > 0 && <span className="font-[650] text-warn">{plural(toCheck, "thing")} to check</span>}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

function Picture({ url }: { url: string | null }) {
  return <Cover src={url} alt="" sizes="118px" cut={20} unoptimized={Boolean(url && !isOnCloudinary(url))} className="w-[86px] shrink-0 sm:w-[118px]" />;
}

/* ─── Most-read posts ─── */

function MostRead({ posts }: { posts: Dashboard["topPosts"] }) {
  return (
    <Panel title="Most read" action={{ label: "Analytics", href: "/admin/analytics" }}>
      {posts.length === 0 ? (
        <EmptyState title="No published posts yet" description="Your posts are ranked here by views." />
      ) : (
        <ol className="rows">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/admin/editor/${post.id}`} className={ROW}>
                <Picture url={post.coverImage} />
                <span className="title-link line-clamp-2 min-w-0 flex-1 leading-snug font-[650] text-text-primary">{post.title}</span>
                <span className="shrink-0 text-lg font-[750] text-text-primary tabular-nums">
                  {post.views.toLocaleString("en-US")}
                  <span className="sr-only"> views</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  );
}

/* ─── Newest TID holders ─── */

function NewestMembers({ developers }: { developers: Dashboard["developers"] }) {
  const [newest, ...others] = developers;
  return (
    <Panel title="Newest TID holders" action={{ label: "All developers", href: "/admin/developers" }}>
      {!newest ? (
        <EmptyState title="No TID holders yet" description="People who claim a TID appear here." />
      ) : (
        <>
          {/* A small version of the card on the public TID page */}
          <a
            href={`/tid/${newest.tid}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${newest.fullName}, ${newest.tid}. Open the public TID page`}
            className="band-black cut group mb-1 grid gap-3.5 p-5 pr-12 [--c:46px] focus-visible:-outline-offset-4 dark:bg-[#171c26]!"
          >
            <span className="flex items-start justify-between gap-4">
              <LogoMark className="w-[46px]" />
              <span className="text-sm text-text-muted">{ago(newest.createdAt)}</span>
            </span>
            <span className="min-w-0">
              <span className="title-link display block text-[1.3125rem] leading-tight break-words">{newest.fullName}</span>
              <span className="mt-1 block font-[650] text-accent-blue-light">{newest.tid}</span>
              <span className="block text-sm">{[newest.role, newest.country].filter(Boolean).join(", ")}</span>
            </span>
          </a>
          <ul>
            {others.map((dev) => (
              <li key={dev.id} className="flex items-center gap-4 border-b border-border-glass py-3 last:border-b-0">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-[650] text-text-primary">{dev.fullName}</span>
                  <span className="block truncate text-sm text-text-muted">{[dev.role, dev.country].filter(Boolean).join(", ")}</span>
                </span>
                <a
                  href={`/tid/${dev.tid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${dev.tid}. Open the public TID page of ${dev.fullName}`}
                  className="shrink-0 text-sm font-[650] text-accent-blue-light hover:underline hover:underline-offset-4"
                >
                  {dev.tid}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}

/* ─── Comments ─── */

function Comments({ comments }: { comments: Dashboard["comments"] }) {
  return (
    <Panel title="Latest comments" action={{ label: "Moderate", href: "/admin/comments" }}>
      {comments.length === 0 ? (
        <EmptyState title="No comments yet" description="What readers write under your posts appears here." />
      ) : (
        <ul className="rows">
          {comments.map((comment) => (
            <li key={comment.id} className="py-4">
              <p className="line-clamp-2 max-w-[70ch] text-text-primary">{comment.content}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-text-muted">
                <span className="font-[650] text-text-secondary">{comment.name || "Anonymous"}</span>
                <span className="max-w-full truncate sm:max-w-80">On {comment.post.title}</span>
                <span>{ago(comment.createdAt)}</span>
                {comment.isHidden && <StatusBadge status="hidden" />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
