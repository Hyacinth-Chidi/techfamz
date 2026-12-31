import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { TodayBand } from "@/components/admin/dashboard/TodayBand";
import { Totals } from "@/components/admin/dashboard/Totals";
import { EmptyState, Panel, StatusBadge } from "@/components/admin/AdminUI";
import BarChart from "@/components/animata/graphs/bar-chart";
import { Cover } from "@/components/brand/Cover";
import { Button } from "@/components/ui/button";
import { dayChart } from "@/lib/daily-views";
import { loadDailyViews } from "@/lib/post-views";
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
    daily,
    enquiryCount, newCount, enquiries,
    productCount, hiddenProducts,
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
    loadDailyViews(14),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: "new" } }),
    prisma.enquiry.findMany({ where: { status: "new" }, orderBy: { createdAt: "desc" }, take: 3, select: { id: true, name: true, service: true, message: true, createdAt: true } }),
    prisma.product.count({ where: { status: { not: "hidden" } } }),
    prisma.product.count({ where: { status: "hidden" } }),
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
    { label: "Enquiries", href: "/admin/enquiries", total: enquiryCount, hint: newCount > 0 ? `${newCount} new` : undefined },
    { label: "Post views", href: "/admin/analytics", total: views._sum.views ?? 0, hint: `on ${plural(postCount, "post")}` },
    { label: "Published posts", href: "/admin/posts", total: postCount, hint: draftCount > 0 ? plural(draftCount, "draft") : "No drafts" },
    { label: "Products", href: "/admin/products", total: productCount, hint: hiddenProducts > 0 ? `${hiddenProducts} hidden` : "On the site" },
    { label: "Comments", href: "/admin/comments", total: commentCount, hint: hiddenCount > 0 ? `${hiddenCount} hidden` : "None hidden" },
    { label: "Open jobs", href: "/admin/jobs", total: openJobs, hint: jobCount > openJobs ? `${jobCount - openJobs} unpublished` : "All published" },
  ];
  return { now, settings, keys, runs, writerDrafts, drafts, draftCount, topPosts, newCount, enquiries, days: dayChart(daily.rows, daily.days), comments, totals };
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
        enquiries={d.newCount}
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
          <NewEnquiries enquiries={d.enquiries} count={d.newCount} />
          <Drafts drafts={d.drafts} count={d.draftCount} now={d.now} />
          <MostRead posts={d.topPosts} />
          <Comments comments={d.comments} />
        </div>
        <div className="grid min-w-0 gap-11 md:grid-cols-2 xl:grid-cols-1">
          <Totals rows={d.totals} />
          <LastDays days={d.days} />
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

/* ─── New enquiries ─── */

function NewEnquiries({ enquiries, count }: { enquiries: Dashboard["enquiries"]; count: number }) {
  if (enquiries.length === 0) return null;
  return (
    <Panel title="New enquiries" action={{ label: count > enquiries.length ? `All ${count}` : "All enquiries", href: "/admin/enquiries" }}>
      <ul className="rows">
        {enquiries.map((enquiry) => (
          <li key={enquiry.id}>
            <Link href={`/admin/enquiries?id=${enquiry.id}`} className="group block py-4 focus-visible:-outline-offset-2">
              <span className="flex flex-wrap items-baseline gap-x-3.5 text-sm text-text-muted">
                <span className="title-link min-w-0 text-[1.03125rem] font-[650] break-words text-text-primary">{enquiry.name}</span>
                {enquiry.service && <span>{enquiry.service}</span>}
                <span>{ago(enquiry.createdAt)}</span>
              </span>
              <span className="mt-1 line-clamp-2 max-w-[70ch] break-words">{enquiry.message}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* ─── Views per day ─── */

function LastDays({ days }: { days: Dashboard["days"] }) {
  const today = days[days.length - 1].value;
  return (
    <Panel title="Views per day" description={`${plural(today, "view")} today`} action={{ label: "Analytics", href: "/admin/analytics#daily" }}>
      <BarChart items={days} unit="views" title="Views per day, the last 14 days" height={150} labelEvery={3} />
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
