import { PageHeader } from "@/components/admin/AdminUI";
import { prisma } from "@/lib/prisma";
import AnalyticsClient, { type AnalyticsData } from "./AnalyticsClient";

export const metadata = {
  title: "Analytics | Admin Dashboard",
};

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const [enquiries, posts, comments, jobs] = await Promise.all([
    prisma.enquiry.findMany({ select: { createdAt: true, status: true } }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      select: {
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

  return (
    <>
      <PageHeader title="Analytics" description="How the blog is read and what else happens on the site, month by month." />
      <AnalyticsClient data={data} now={new Date().toISOString()} />
    </>
  );
}
