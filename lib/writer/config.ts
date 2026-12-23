/** The writer's fixed limits and the topics it starts with. */

export const LIMITS = {
  /** This many words in a row found in a source count as copied. */
  copiedWords: 12,
  minSources: 2,
  maxPages: 5,
  maxSearches: 2,
  excerptMin: 120,
  excerptMax: 155,
  bodyMinWords: 700,
  bodyMaxWords: 1100,
  /** An answer shorter than this is a failed attempt, not an article. */
  bodyFailWords: 200,
  attemptsPerStep: 3,
  headlinesPerTopic: 25,
  quietTopicHeadlines: 3,
  quietTopicHours: 48,
  headlineDays: 7,
  coveredDays: 60,
} as const;

export const DEFAULT_HOURS = [7, 13, 18];

export type DefaultTopic = {
  name: string;
  postCategory: string;
  searchSites: string[];
  feeds: { name: string; url: string }[];
};

/**
 * Only sites whose robots.txt and written terms do not forbid robots or AI. Checked on 23 December
 * 2026 with scripts/check-sources.mts and by reading each site's terms of use.
 *
 * Left out because of their rules: BBC, Al Jazeera, DW, France 24, TechCrunch, The Verge, Ars
 * Technica (they shut out AI robots); NVIDIA, AWS, Apple, Hacker News, KDnuggets, WeeTracker (their
 * terms forbid robots); Cloudflare, Phys.org, Meta, GitHub (their terms limit AI or automated use);
 * Punch, Africanews, ProPublica (their terms forbid rewriting or automated use).
 * The Decoder and UN News close only their feeds to robots, so they are search sites here.
 */
export const DEFAULT_TOPICS: DefaultTopic[] = [
  {
    name: "AI",
    postCategory: "Ai",
    searchSites: ["the-decoder.com", "siliconangle.com", "openai.com", "blog.google", "deepmind.google", "research.google", "huggingface.co", "mistral.ai", "news.mit.edu", "infoq.com"],
    feeds: [
      { name: "SiliconANGLE AI", url: "https://siliconangle.com/category/ai/feed/" },
      { name: "OpenAI", url: "https://openai.com/news/rss.xml" },
      { name: "Google AI", url: "https://blog.google/technology/ai/rss/" },
      { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml" },
      { name: "Google Research", url: "https://research.google/blog/rss/" },
      { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml" },
      { name: "Mistral", url: "https://mistral.ai/rss.xml" },
      { name: "MIT News", url: "https://news.mit.edu/rss/topic/artificial-intelligence2" },
    ],
  },
  {
    name: "Tech updates",
    postCategory: "Tech News",
    searchSites: ["techcabal.com", "thecondia.com", "disruptafrica.com", "thehackernews.com", "infoq.com", "eff.org", "krebsonsecurity.com", "siliconangle.com"],
    feeds: [
      { name: "TechCabal", url: "https://techcabal.com/feed/" },
      { name: "Condia", url: "https://thecondia.com/rss/" },
      { name: "Disrupt Africa", url: "https://disruptafrica.com/feed/" },
      { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews" },
      { name: "InfoQ", url: "https://feed.infoq.com/" },
      { name: "EFF", url: "https://www.eff.org/rss/updates.xml" },
      { name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/" },
    ],
  },
  {
    name: "Global news",
    postCategory: "News",
    searchSites: ["news.un.org", "press.un.org", "globalvoices.org", "news.mongabay.com", "channelstv.com", "premiumtimesng.com", "nasa.gov", "gov.uk"],
    feeds: [
      { name: "UN Press", url: "https://press.un.org/en/rss.xml" },
      { name: "Global Voices", url: "https://globalvoices.org/feed/" },
      { name: "Mongabay", url: "https://news.mongabay.com/feed/" },
      { name: "Channels TV", url: "https://www.channelstv.com/feed/" },
      { name: "Premium Times", url: "https://www.premiumtimesng.com/feed" },
      { name: "NASA", url: "https://www.nasa.gov/news-release/feed/" },
      { name: "UK Foreign Office", url: "https://www.gov.uk/government/organisations/foreign-commonwealth-development-office.atom" },
    ],
  },
];
