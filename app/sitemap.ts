import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

// Build the sitemap on every request. Without this, Next.js renders it once at deploy time
// and posts or jobs published afterwards never appear in it.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.techfamz.com";

  // Static routes. Their content only changes with a deploy, so they carry no lastModified:
  // search engines trust lastmod only when it is accurate. /blog and /jobs get theirs below.
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/identity`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/identity/claim`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/partners`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/jobs`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Dynamic Blog Posts & Job Listings
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });

    const postRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    const jobs = await prisma.job.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });

    const jobRoutes = jobs.map((job) => ({
      url: `${baseUrl}/jobs/${job.slug}`,
      lastModified: job.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    // A listing page changes when its newest item does
    const newest = (dates: Date[]) =>
      dates.length > 0 ? new Date(Math.max(...dates.map((d) => d.getTime()))) : undefined;
    const blogIndex = routes.find((r) => r.url === `${baseUrl}/blog`);
    const jobsIndex = routes.find((r) => r.url === `${baseUrl}/jobs`);
    if (blogIndex) blogIndex.lastModified = newest(posts.map((p) => p.updatedAt));
    if (jobsIndex) jobsIndex.lastModified = newest(jobs.map((j) => j.updatedAt));

    return [...routes, ...postRoutes, ...jobRoutes];
  } catch (error) {
    console.error("Failed to generate dynamic sitemap routes:", error);
    return routes;
  }
}
