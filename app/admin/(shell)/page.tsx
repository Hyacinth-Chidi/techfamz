import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Cpu, ExternalLink, ImagePlus, PenLine } from "lucide-react";
import { DayBand } from "@/components/admin/dashboard/DayBand";
import { YearBoard } from "@/components/admin/dashboard/YearBoard";
import { EmptyState, Panel, StatusBadge } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { countByMonth, startOfMonthUTC } from "@/lib/analytics";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SETTINGS } from "@/lib/writer/config";
import { hasWorkingKey } from "@/lib/writer/secrets";
import { SESSIONS, waitingDrafts } from "@/lib/writer/store";
import { newsAge, plural } from "./writer/format";

export const dynamic = "force-dynamic";

const HOUR = 3_600_000;
/** After this, a draft about the news is probably too old to publish. */
const OLD_NEWS_HOURS = 24;

const dates = { select: { createdAt: true } } as const;
const ago = (date: Date) => formatDistanceToNow(date, { addSuffix: true });
const isOnCloudinary = (url: string) => url.startsWith("https://res.cloudinary.com/");

async function loadDashboard() {
  const now = new Date();
  const yearStart = startOfMonthUTC(now, 11);
  const thisYear = { createdAt: { gte: yearStart } };
  const [
    settings, keys, runs, writerDrafts,
    drafts, draftCount, postCount, views, topPosts, postDates,
    developerCount, developers, developerDates,
    commentCount, hiddenCount, comments, commentDates,
    openJobs, jobCount, jobDates,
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
    prisma.post.findMany({ where: { published: true, ...thisYear }, ...dates }),
    prisma.developer.count(),
    prisma.developer.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, fullName: true, tid: true, role: true, country: true, createdAt: true } }),
    prisma.developer.findMany({ where: thisYear, ...dates }),
    prisma.comment.count(),
    prisma.comment.count({ where: { isHidden: true } }),
    prisma.comment.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, content: true, isHidden: true, createdAt: true, post: { select: { title: true } } },
    }),
    prisma.comment.findMany({ where: thisYear, ...dates }),
    prisma.job.count({ where: { published: true } }),
    prisma.job.count(),
    prisma.job.findMany({ where: { published: true, ...thisYear }, ...dates }),
  ]);

  const perMonth = (rows: { createdAt: Date }[]) => countByMonth(rows.map((r) => r.createdAt), yearStart, now);
  const year = [
    { label: "TID holders", href: "/admin/developers", total: developerCount, hint: "All time", months: perMonth(developerDates) },
    { label: "Published posts", href: "/admin/posts", total: postCount, hint: draftCount > 0 ? plural(draftCount, "draft") : "No drafts", months: perMonth(postDates) },
    { label: "Comments", href: "/admin/comments", total: commentCount, hint: hiddenCount > 0 ? `${hiddenCount} hidden` : "None hidden", months: perMonth(commentDates) },
    { label: "Open jobs", href: "/admin/jobs", total: openJobs, hint: jobCount > openJobs ? `${jobCount - openJobs} unpublished` : "All published", months: perMonth(jobDates) },
  ];
  return { now, settings, keys, runs, writerDrafts, drafts, draftCount, postCount, views: views._sum.views ?? 0, topPosts, developers, comments, year };
}

type Dashboard = Awaited<ReturnType<typeof loadDashboard>>;

export default async function AdminDashboard() {
  const d = await loadDashboard();
  return (
    <div>
      <DayBand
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Drafts drafts={d.drafts} count={d.draftCount} now={d.now} />
        <MostRead posts={d.topPosts} views={d.views} count={d.postCount} />
        <div className="min-w-0 lg:col-span-5">
          <YearBoard rows={d.year} />
        </div>
        <NewestMembers developers={d.developers} />
        <Comments comments={d.comments} />
      </div>
    </div>
  );
}

/* ─── Drafts ─── */

function Drafts({ drafts, count, now }: { drafts: Dashboard["drafts"]; count: number; now: Date }) {
  return (
    <Panel title="Your drafts" action={{ label: count > drafts.length ? `All ${count}` : "All posts", href: "/admin/posts" }} className="min-w-0 lg:col-span-3">
      {drafts.length === 0 ? (
        <EmptyState
          icon={PenLine}
          title="No drafts"
          description="Articles from the AI writer and your own unfinished posts wait here."
          action={
            <Button asChild variant="outline" size="xs">
              <Link href="/admin/editor/new">Write a post</Link>
            </Button>
          }
        />
      ) : (
        <ul className="divide-y divide-border-glass">
          {drafts.map((draft) => {
            const hours = draft.writerRun?.storyAt ? Math.max(0, Math.round((now.getTime() - draft.writerRun.storyAt.getTime()) / HOUR)) : null;
            const age = hours === null ? null : newsAge(hours);
            const toCheck = draft.writerRun?.warnings.length ?? 0;
            return (
              <li key={draft.id}>
                <Link href={`/admin/editor/${draft.id}`} className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-text-primary/2.5 focus-visible:-outline-offset-2">
                  {draft.coverImage ? (
                    <Cover url={draft.coverImage} className="h-16 w-28" />
                  ) : (
                    <span className="flex h-16 w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border-glass-hover text-xs text-text-muted transition-colors group-hover:border-accent-blue-light group-hover:text-accent-blue-light">
                      <ImagePlus size={16} aria-hidden="true" />
                      Add image
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug text-text-primary">{draft.title}</span>
                    <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-text-muted">
                      {draft.category && <span>{draft.category}</span>}
                      {age ? (
                        <span className={hours !== null && hours >= OLD_NEWS_HOURS ? "text-amber-600 dark:text-amber-400" : undefined}>{age.charAt(0).toUpperCase() + age.slice(1)}</span>
                      ) : (
                        <span>Edited {ago(draft.updatedAt)}</span>
                      )}
                      {toCheck > 0 && <span className="text-amber-600 dark:text-amber-400">{plural(toCheck, "thing")} to check</span>}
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

function Cover({ url, className }: { url: string; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg border border-border-glass bg-bg-secondary ${className}`}>
      <Image src={url} alt="" fill sizes="112px" unoptimized={!isOnCloudinary(url)} className="object-cover" />
    </span>
  );
}

/* ─── Most-read posts ─── */

function MostRead({ posts, views, count }: { posts: Dashboard["topPosts"]; views: number; count: number }) {
  const most = Math.max(1, posts[0]?.views ?? 0);
  return (
    <Panel title="Most read" action={{ label: "Analytics", href: "/admin/analytics" }} className="min-w-0 lg:col-span-2">
      {posts.length === 0 ? (
        <EmptyState title="No published posts yet" description="Your posts are ranked here by views." />
      ) : (
        <>
          <p className="px-4 pt-4 text-sm text-text-muted">
            <span className="block text-[1.75rem] font-bold leading-none tracking-[-0.03em] text-text-primary">{views.toLocaleString("en-US")}</span>
            <span className="mt-1.5 block">views on {plural(count, "post")}, all time</span>
          </p>
          <ol className="space-y-4 px-4 pb-5 pt-5">
            {posts.map((post) => (
              <li key={post.id} className="flex items-center gap-3">
                {post.coverImage ? <Cover url={post.coverImage} className="h-10 w-16" /> : <span className="h-10 w-16 shrink-0 rounded-lg border border-border-glass bg-bg-secondary" />}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <Link href={`/admin/editor/${post.id}`} title={post.title} className="truncate text-text-secondary transition-colors hover:text-accent-blue-light">
                      {post.title}
                    </Link>
                    <span className="shrink-0 font-semibold tabular-nums text-text-primary">{post.views.toLocaleString("en-US")}</span>
                  </div>
                  <div className="mt-1.5 h-1.5" aria-hidden="true">
                    <div className="h-full rounded-r-[4px] bg-[#2a78d6] dark:bg-[#3987e5]" style={{ width: `${post.views > 0 ? Math.max(1.5, (post.views / most) * 100) : 0}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </Panel>
  );
}

/* ─── Newest TID holders ─── */

function NewestMembers({ developers }: { developers: Dashboard["developers"] }) {
  const [newest, ...others] = developers;
  return (
    <Panel title="Newest TID holders" action={{ label: "All developers", href: "/admin/developers" }} className="min-w-0 lg:col-span-2">
      {!newest ? (
        <EmptyState title="No TID holders yet" description="People who claim a TID appear here." />
      ) : (
        <>
          <div className="p-4 pb-2">
            {/* A small version of the card on the public TID page */}
            <a
              href={`/tid/${newest.tid}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${newest.fullName}, ${newest.tid}. Open the public TID page`}
              className="group relative block overflow-hidden rounded-xl border border-white/12 bg-brand-navy p-4 pb-5 transition-colors hover:border-white/30"
            >
              <span className="flex items-center justify-between">
                <span className="flex h-6 w-8 items-center justify-center rounded border border-cta-yellow/45 bg-cta-yellow/18">
                  <Cpu size={14} className="text-cta-yellow" aria-hidden="true" />
                </span>
                <span className="text-xs text-white/60">{ago(newest.createdAt)}</span>
              </span>
              <span className="mt-4 block font-mono text-xl font-bold tracking-widest text-[#60a5fa]">{newest.tid}</span>
              <span className="mt-1 block truncate text-lg font-bold tracking-tight text-white">{newest.fullName}</span>
              <span className="block truncate text-sm text-white/70">{[newest.role, newest.country].filter(Boolean).join(", ")}</span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-cta-yellow" aria-hidden="true" />
            </a>
          </div>
          <ul className="px-4 pb-3">
            {others.map((dev) => (
              <li key={dev.id} className="flex items-center gap-3 border-b border-border-glass py-2.5 last:border-b-0">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-text-primary">{dev.fullName}</span>
                  <span className="block truncate text-xs text-text-muted">{[dev.role, dev.country].filter(Boolean).join(", ")}</span>
                </span>
                <a
                  href={`/tid/${dev.tid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the public TID page of ${dev.fullName}`}
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-accent-blue-light hover:underline"
                >
                  {dev.tid}
                  <ExternalLink size={11} aria-hidden="true" />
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
    <Panel title="Latest comments" action={{ label: "Moderate", href: "/admin/comments" }} className="min-w-0 lg:col-span-3">
      {comments.length === 0 ? (
        <EmptyState title="No comments yet" description="What readers write under your posts appears here." />
      ) : (
        <ul className="divide-y divide-border-glass">
          {comments.map((comment) => (
            <li key={comment.id} className="px-4 py-4">
              <p className="line-clamp-2 text-[0.9375rem] leading-relaxed text-text-primary">{comment.content}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
                <span className="font-medium text-text-secondary">{comment.name || "Anonymous"}</span>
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
