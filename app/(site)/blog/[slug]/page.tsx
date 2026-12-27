import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Metadata, ResolvingMetadata } from "next";
import { format } from "date-fns";
import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { SharePost } from "@/components/blog/SharePost";
import CommentSection from "@/components/blog/CommentSection";
import ViewTracker from "@/components/blog/ViewTracker";
import { PostCard } from "@/components/blog/PostCard";
import { Cover } from "@/components/brand/Cover";


interface Props {
  params: Promise<{ slug: string }>;
}

async function getPostBySlug(slug: string) {
  try {
    return await prisma.post.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error("Failed to fetch blog post:", error);
    return null;
  }
}

async function getRelatedPosts(currentSlug: string, category: string | null) {
  try {
    // Try same-category posts first, fallback to latest posts
    const posts = await prisma.post.findMany({
      where: {
        published: true,
        slug: { not: currentSlug },
        ...(category ? { category } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        slug: true,
        coverImage: true,
        category: true,
        createdAt: true,
      },
    });

    // If no same-category posts, get latest from any category
    if (posts.length === 0 && category) {
      return await prisma.post.findMany({
        where: {
          published: true,
          slug: { not: currentSlug },
        },
        orderBy: { createdAt: "desc" },
        take: 3,
        select: {
          id: true,
          title: true,
          slug: true,
          coverImage: true,
          category: true,
          createdAt: true,
        },
      });
    }

    return posts;
  } catch {
    return [];
  }
}

/** Estimated reading time from the post HTML (~225 words per minute). */
function getReadingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: post.title,
    description: post.excerpt || "Read more on the Techfamz blog.",
    openGraph: {
      title: post.title,
      description: post.excerpt || "",
      type: "article",
      publishedTime: post.createdAt.toISOString(),
      authors: ["Techfamz"],
      images: post.coverImage ? [post.coverImage] : previousImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || "",
      images: post.coverImage ? [post.coverImage] : [],
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

import { Suspense } from "react";
import { PostDetailSkeleton } from "@/components/blog/PostCardSkeleton";

async function PostDetail({ slug }: { slug: string }) {
  const post = await getPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  // Generate JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: post.coverImage ? [post.coverImage] : [],
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: [
      {
        "@type": "Organization",
        name: "Techfamz",
        url: "https://www.techfamz.com",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="mx-auto max-w-[760px] px-5 pt-9 pb-20 md:px-6 md:pt-[54px]">
        <ViewTracker slug={post.slug} />

        <nav className="mb-5 flex flex-wrap items-center gap-2 text-[0.90625rem] text-text-muted" aria-label="Breadcrumb">
          <Link href="/blog" className="font-semibold text-accent-blue-light hover:underline hover:underline-offset-4">
            Blog
          </Link>
          {post.category && (
            <>
              <span>/</span>
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className="font-semibold text-accent-blue-light hover:underline hover:underline-offset-4"
              >
                {post.category}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="max-w-[200px] truncate">{post.title}</span>
        </nav>

        <header className="mb-6">
          <h1 className="mb-5 text-[clamp(2.0625rem,4vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.024em] text-balance break-words [font-stretch:112%]">
            {post.title}
          </h1>
          {post.excerpt && <p className="mb-4 text-lg leading-normal text-text-muted md:text-[1.3125rem]">{post.excerpt}</p>}
          <p className="flex flex-wrap gap-x-4 text-[0.9375rem] text-text-muted">
            <time dateTime={post.createdAt.toISOString()}>{format(post.createdAt, "MMMM d, yyyy")}</time>{" "}
            <span>{getReadingMinutes(post.content)} min read</span>
          </p>
        </header>

        <SharePost title={post.title} path={`/blog/${post.slug}`} className="mb-9" />

        {post.coverImage && (
          <Cover src={post.coverImage} alt={post.title} cut={80} sizes="(min-width: 768px) 712px, 92vw" priority className="mb-10" />
        )}

        <div
          className="prose article"
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(post.content, {
              transformTags: { h1: "h2" },
              allowedTags: [
                "h1","h2","h3","h4","h5","h6",
                "p","br","strong","em","u","s","del","mark","code","pre","blockquote","hr",
                "ul","ol","li",
                "a","img","iframe",
                "table","thead","tbody","tr","th","td",
                "div","span",
              ],
              allowedAttributes: {
                a: ["href", "target", "rel", "class"],
                img: ["src", "alt", "class", "width", "height"],
                iframe: ["src", "width", "height", "allowfullscreen", "allow", "frameborder", "title", "class", "style", "data-youtube-video"],
                th: ["colspan", "rowspan"],
                td: ["colspan", "rowspan"],
                "*": ["class", "style"],
              },
              allowedStyles: {
                "*": {
                  "text-align": [/^(left|right|center|justify)$/],
                },
              },
            }),
          }}
        />

        <SharePost title={post.title} path={`/blog/${post.slug}`} className="mt-12" />

        <CommentSection postId={post.id} />
      </article>
    </>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;

  return (
    <main className="min-h-screen">
      <Suspense fallback={<PostDetailSkeleton />}>
        <PostDetail slug={resolvedParams.slug} />
      </Suspense>
      <Suspense>
        <RelatedPosts slug={resolvedParams.slug} />
      </Suspense>
    </main>
  );
}

async function RelatedPosts({ slug }: { slug: string }) {
  const post = await getPostBySlug(slug);
  if (!post) return null;

  const related = await getRelatedPosts(slug, post.category);
  if (related.length === 0) return null;

  return (
    <section className="bg-bg-secondary pt-14 pb-20 lg:pt-[70px] lg:pb-[90px]">
      <div className="wrap">
        <h2 className="display display-3 mb-8">{post.category ? `More in ${post.category}` : "More Articles"}</h2>
        <div className="grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((relatedPost) => (
            <PostCard key={relatedPost.id} post={relatedPost} heading="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
