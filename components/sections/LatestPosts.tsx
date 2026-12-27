import Link from "next/link";
import { PostMeta } from "@/components/blog/PostMeta";
import { Cover } from "@/components/brand/Cover";
import type { LatestPost } from "@/lib/latest-posts";

/** The newest article large, the four before it beside it. Without articles the section is left out. */
export default function LatestPosts({ posts }: { posts: LatestPost[] }) {
  if (posts.length === 0) return null;
  const [first, ...others] = posts;

  return (
    <section className="py-[68px] lg:py-[110px]">
      <div className="wrap">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:mb-11 lg:flex-row lg:items-end">
          <h2 className="display display-2">Latest from the Journal</h2>
          <Link href="/blog" className="under">
            All articles
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.62fr_1fr] lg:gap-11">
          <Link href={`/blog/${first.slug}`} className="group">
            <Cover src={first.coverImage} alt="" cut={80} sizes="(min-width: 1264px) 710px, (min-width: 1024px) 56vw, 92vw" />
            <h3 className="title-link mt-5 mb-2.5 text-[clamp(1.5rem,2.5vw,2.125rem)] [font-stretch:112%]">
              {first.title}
            </h3>
            <PostMeta category={first.category} date={first.createdAt} />
          </Link>

          <div className="grid content-start gap-7">
            {others.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group grid grid-cols-[112px_1fr] gap-4 sm:grid-cols-[148px_1fr] sm:gap-5">
                <Cover src={post.coverImage} alt="" cut={26} sizes="148px" className="self-start" />
                <div>
                  <h3 className="title-link mb-1.5 text-[1.0625rem] sm:text-lg">
                    {post.title}
                  </h3>
                  <PostMeta category={post.category} date={post.createdAt} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
