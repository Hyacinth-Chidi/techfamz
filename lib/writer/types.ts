export type Voice = "friend" | "reporter";

export type Topic = { id: string; name: string; postCategory: string; searchSites: string[] };

export type Headline = {
  id: string;
  topicId: string;
  title: string;
  summary: string;
  url: string;
  publishedAt: Date;
  /** The article itself, when the feed carries it. */
  fullText: string | null;
};

/** A page the writer has read. `site` is the website's name without "www.". */
export type Source = { url: string; site: string; title: string; text: string };

/** `links` are the addresses the article itself links to, as written on the page. */
export type Page = Source & { links: string[] };
