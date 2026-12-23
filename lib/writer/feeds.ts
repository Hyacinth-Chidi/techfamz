import Parser from "rss-parser";
import { extractArticle, plainText } from "./extract.ts";
import type { Headline } from "./types.ts";

const SUMMARY_CHARS = 500;
const TITLE_CHARS = 300;
const FULL_TEXT_WORDS = 150;

type Item = { title?: string; link?: string; isoDate?: string; summary?: string; content?: string; "content:encoded"?: string };

/** The story's own address: absolute, without tracking codes, so one story is stored once. */
function storyUrl(link: string | undefined, feedUrl: string): string | null {
  if (!link || !URL.canParse(link.trim(), feedUrl)) return null;
  const url = new URL(link.trim(), feedUrl);
  if (!["http:", "https:"].includes(url.protocol)) return null;
  for (const name of [...url.searchParams.keys()]) if (name.startsWith("utm_")) url.searchParams.delete(name);
  url.hash = "";
  return url.href;
}

/** Headlines from an RSS or Atom feed. Throws when the text is not a feed. */
export async function parseFeed(xml: string, feedUrl: string, now: Date): Promise<Omit<Headline, "id" | "topicId">[]> {
  const feed = await new Parser<object, Item>().parseString(xml);
  return feed.items.flatMap((item: Item) => {
    const title = plainText(item.title ?? "").slice(0, TITLE_CHARS);
    const url = storyUrl(item.link, feedUrl);
    if (!title || !url) return [];

    const time = Date.parse(item.isoDate ?? "");
    const body = item["content:encoded"] ?? item.content ?? "";
    const article = extractArticle(body).text || plainText(body);
    return {
      title,
      url,
      summary: plainText(item.summary ?? item.content ?? body).slice(0, SUMMARY_CHARS),
      publishedAt: Number.isNaN(time) || time > now.getTime() ? now : new Date(time),
      fullText: article.split(/\s+/).length >= FULL_TEXT_WORDS ? article : null,
    };
  });
}
