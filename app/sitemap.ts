import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog/store";
import { prisma } from "@/lib/prisma";

// Build the sitemap on every request. Without this, Next.js renders it once at deploy time
// and posts or jobs published afterwards never appear in it.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.techfamz.com";

  // Static routes. Their words only change with a deploy, so they carry no lastModified:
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
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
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

  // Services and products that visitors can see. Empty when the database does not answer.
  const { services, products } = await getCatalog();
  const catalogRoutes = [...services.map((s) => ({ path: `/services/${s.slug}`, ...s })), ...products.map((p) => ({ path: `/products/${p.slug}`, ...p }))].map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: new Date(entry.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  routes.push(...catalogRoutes);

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
