import { unstable_cache } from "next/cache";
import { orNothing } from "@/lib/or-nothing";
import { prisma } from "@/lib/prisma";

const findLatest = unstable_cache(
  () =>
    prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, title: true, slug: true, coverImage: true, category: true, createdAt: true },
    }),
  ["home-latest-posts"],
  { revalidate: 300 }
);

/** The five newest published articles for the home page, remembered for 5 minutes. Publishing refreshes them at once. */
export async function getLatestPosts() {
  const posts = await orNothing("the latest articles", findLatest);
  // Dates come back from the cache as text
  return posts.map((post) => ({ ...post, createdAt: new Date(post.createdAt) }));
}

export type LatestPost = Awaited<ReturnType<typeof getLatestPosts>>[number];
