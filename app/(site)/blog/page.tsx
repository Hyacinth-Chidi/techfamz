import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Metadata } from "next";
import { Suspense } from "react";
import { PostsListSkeleton } from "@/components/blog/PostCardSkeleton";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { PostCard } from "@/components/blog/PostCard";
import { PostMeta } from "@/components/blog/PostMeta";
import { Cover } from "@/components/brand/Cover";
import { EmptyBlock } from "@/components/shared/EmptyBlock";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Ecosystem Insights & Updates — Techfamz Blog",
  description: "Deep dives, tutorials, and updates from the network building the infrastructure for African tech talent.",
  openGraph: {
    title: "Ecosystem Insights & Updates — Techfamz Blog",
    description: "Deep dives, tutorials, and updates from the network building the infrastructure for African tech talent.",
    url: "https://www.techfamz.com/blog",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecosystem Insights & Updates — Techfamz Blog",
    description: "Deep dives, tutorials, and updates from the network building the infrastructure for African tech talent.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/blog",
  },
};

export const dynamic = "force-dynamic";

async function getPublishedPosts() {
  try {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverImage: true,
        category: true,
        createdAt: true,
        author: {
          select: { email: true },
        },
      },
    });
  } catch (error) {
    console.error("Failed to fetch blog posts:", error);
    return null;
  }
}

async function getCategories(): Promise<string[]> {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true, category: { not: null } },
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    });
    return posts
      .map((p) => p.category)
      .filter((c): c is string => c !== null);
  } catch {
    return [];
  }
}

async function PostsList({ category }: { category?: string }) {
  const posts = await getPublishedPosts();

  if (posts === null) {
    return (
      <EmptyBlock
        title="Something went wrong"
        action={
          <Button asChild>
            <Link href="/blog">Retry</Link>
          </Button>
        }
      >
        We couldn&apos;t load the blog posts right now. Please try again later.
      </EmptyBlock>
    );
  }

  // Filter by category if specified
  const filteredPosts = category
    ? posts.filter((post) => post.category === category)
    : posts;

  if (filteredPosts.length === 0) {
    return (
      <EmptyBlock
        action={
          category && (
            <Button asChild>
              <Link href="/blog">View All Articles</Link>
            </Button>
          )
        }
      >
        {category ? `No articles found in "${category}".` : "No articles yet. Stay tuned!"}
      </EmptyBlock>
    );
  }

  const [featured, ...rest] = filteredPosts;

  return (
    <>
      {/* The newest article, large */}
      <Link href={`/blog/${featured.slug}`} className="group mb-12 grid gap-5 lg:mb-[70px] lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-11">
        <Cover src={featured.coverImage} alt={featured.title} cut={80} sizes="(min-width: 1264px) 684px, (min-width: 1024px) 55vw, 92vw" priority />
        <div>
          <PostMeta category={featured.category} date={featured.createdAt} />
          <h2 className="title-link mt-3 mb-4 text-[clamp(1.6875rem,3vw,2.5rem)] leading-[1.1] [font-stretch:114%]">{featured.title}</h2>
          {featured.excerpt && <p className="mb-5 line-clamp-3">{featured.excerpt}</p>}
          <span className="under">Read article</span>
        </div>
      </Link>

      {rest.length > 0 && (
        <div className="grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <PostCard key={post.id} post={post} heading="h2" />
          ))}
        </div>
      )}
    </>
  );
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const categories = await getCategories();

  return (
    <main>
      <section className="band-black pt-10 pb-6 lg:pt-14">
        <div className="wrap">
          <h1 className="display display-1">The Techfamz Journal</h1>
          <p className="lede mt-5 mb-8 max-w-[40rem]">
            Engineering perspectives, platform evolution, and architectural deep dives from the builders shaping African tech.
          </p>
          {categories.length > 0 && <CategoryFilter categories={categories} active={category} />}
        </div>
      </section>

      <div className="wrap pt-10 pb-20 lg:pt-14 lg:pb-[110px]">
        <Suspense fallback={<PostsListSkeleton />}>
          <PostsList category={category} />
        </Suspense>
      </div>
    </main>
  );
}
