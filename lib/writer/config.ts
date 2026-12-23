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

/** Only sites whose robots.txt and terms do not forbid AI use. See scripts/check-sources.mts. */
export const DEFAULT_TOPICS: DefaultTopic[] = [
  {
    name: "AI",
    postCategory: "Ai",
    searchSites: ["the-decoder.com", "openai.com", "blog.google", "deepmind.google", "huggingface.co", "blogs.nvidia.com", "news.mit.edu", "aws.amazon.com"],
    feeds: [
      { name: "The Decoder", url: "https://the-decoder.com/feed/" },
      { name: "AWS Machine Learning", url: "https://aws.amazon.com/blogs/machine-learning/feed/" },
      { name: "OpenAI", url: "https://openai.com/news/rss.xml" },
      { name: "Google AI", url: "https://blog.google/technology/ai/rss/" },
      { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml" },
      { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml" },
      { name: "NVIDIA", url: "https://blogs.nvidia.com/feed/" },
      { name: "MIT News", url: "https://news.mit.edu/rss/topic/artificial-intelligence2" },
    ],
  },
  {
    name: "Tech updates",
    postCategory: "Tech News",
    searchSites: ["techcabal.com", "disrupt-africa.com", "blog.cloudflare.com", "github.blog"],
    feeds: [
      { name: "TechCabal", url: "https://techcabal.com/feed/" },
      { name: "Disrupt Africa", url: "https://disrupt-africa.com/feed/" },
      { name: "Cloudflare", url: "https://blog.cloudflare.com/rss/" },
      { name: "GitHub Blog", url: "https://github.blog/feed/" },
      { name: "Hacker News", url: "https://news.ycombinator.com/rss" },
    ],
  },
  {
    name: "Global news",
    postCategory: "News",
    searchSites: ["news.un.org", "globalvoices.org"],
    feeds: [
      { name: "UN News", url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml" },
      { name: "Global Voices", url: "https://globalvoices.org/feed/" },
    ],
  },
];
