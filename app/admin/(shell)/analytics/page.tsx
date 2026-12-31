import { DailyViews } from "@/components/admin/DailyViews";
import { PageHeader } from "@/components/admin/AdminUI";
import { loadDailyViews } from "@/lib/post-views";
import { prisma } from "@/lib/prisma";
import AnalyticsClient, { type AnalyticsData } from "./AnalyticsClient";

export const metadata = {
  title: "Analytics | Admin Dashboard",
};

export const dynamic = "force-dynamic";

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ post?: string | string[] }> }) {
  const { post: startWith } = await searchParams;
  const [daily, firstDay, enquiries, posts, comments, jobs] = await Promise.all([
    loadDailyViews(30),
    prisma.postDay.aggregate({ _min: { day: true } }),
    prisma.enquiry.findMany({ select: { createdAt: true, status: true } }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        category: true,
        views: true,
        published: true,
        createdAt: true,
        _count: { select: { comments: true } },
      },
    }),
    prisma.comment.findMany({ select: { createdAt: true, isHidden: true } }),
    prisma.job.findMany({ select: { createdAt: true, published: true } }),
  ]);

  // Only plain, serialisable fields go to the client
  const data: AnalyticsData = {
    enquiries: enquiries.map((e) => ({ createdAt: e.createdAt.toISOString(), status: e.status })),
    posts: posts.map((p) => ({
      title: p.title,
      slug: p.slug,
      category: p.category,
      views: p.views,
      published: p.published,
      createdAt: p.createdAt.toISOString(),
      comments: p._count.comments,
    })),
    comments: comments.map((c) => ({ createdAt: c.createdAt.toISOString(), isHidden: c.isHidden })),
    jobs: jobs.map((j) => ({ createdAt: j.createdAt.toISOString(), published: j.published })),
  };

  const since = firstDay._min.day;
  return (
    <>
      <PageHeader title="Analytics" description="How the blog is read, day by day and month by month, and what else happens on the site." />
      <DailyViews
        {...daily}
        since={since && new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(since)}
        posts={posts.filter((p) => p.published).map(({ id, title, slug }) => ({ id, title, slug }))}
        startWith={typeof startWith === "string" ? startWith : undefined}
      />
      <AnalyticsClient data={data} now={new Date().toISOString()} />
    </>
  );
}
