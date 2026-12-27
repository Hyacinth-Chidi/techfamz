import Link from "next/link";
import { Cover } from "@/components/brand/Cover";
import { PostMeta } from "@/components/blog/PostMeta";

type Props = {
  post: { title: string; slug: string; coverImage: string | null; category: string | null; createdAt: Date; excerpt?: string | null };
  /** The heading level that fits the page around the card. */
  heading: "h2" | "h3";
};

/** An article in a grid of three: cover, title, category, date and the first lines. The whole card is one link. */
export function PostCard({ post, heading: Heading }: Props) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <Cover src={post.coverImage} alt={post.title} cut={46} sizes="(min-width: 1264px) 374px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
      <Heading className="title-link mt-4 mb-2 line-clamp-3 text-[1.3125rem]">{post.title}</Heading>
      <PostMeta category={post.category} date={post.createdAt} />
      {post.excerpt && <p className="mt-2.5 line-clamp-2 text-base">{post.excerpt}</p>}
    </Link>
  );
}
