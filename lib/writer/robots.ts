/** Decides whether a website allows this writer to use it, from its robots.txt. */

const OUR_BOT = "techfamzbot";
const AI_BOTS = ["GPTBot", "ClaudeBot", "anthropic-ai", "CCBot", "Google-Extended", "PerplexityBot"];

export type SiteVerdict = {
  /** False when the site asks every robot, or ours, not to open this path. */
  pathAllowed: boolean;
  /** Well-known AI robots that the site shuts out completely. */
  aiBotsBlocked: string[];
  /** Lines that forbid scraping or AI use in words, quoted for the owner to read. */
  restrictions: string[];
};

type Rule = { allow: boolean; path: string };
type Group = { agents: string[]; rules: Rule[] };

function parse(txt: string): { groups: Group[]; comments: string[]; signals: string[] } {
  const groups: Group[] = [];
  const comments: string[] = [];
  const signals: string[] = [];
  let readingAgents = false;
  for (const line of txt.split(/\r?\n/)) {
    const hash = line.indexOf("#");
    if (hash >= 0) comments.push(line.slice(hash + 1).trim());
    const [, key, value] = /^\s*([\w-]+)\s*:\s*(.*?)\s*$/.exec(hash >= 0 ? line.slice(0, hash) : line) ?? [];
    if (!key) continue;
    switch (key.toLowerCase()) {
      case "user-agent":
        if (!readingAgents) groups.push({ agents: [], rules: [] });
        groups[groups.length - 1].agents.push(value.toLowerCase());
        readingAgents = true;
        continue;
      case "allow":
      case "disallow":
        // An empty "Disallow:" means nothing is disallowed
        if (value) groups[groups.length - 1]?.rules.push({ allow: key.toLowerCase() === "allow", path: value });
        break;
      case "content-signal":
        signals.push(`${key}: ${value}`);
    }
    readingAgents = false;
  }
  return { groups, comments, signals };
}

function rulesFor(groups: Group[], agent: string): Rule[] {
  return groups.filter((g) => g.agents.includes(agent)).flatMap((g) => g.rules);
}

function matches(rule: string, path: string): boolean {
  const anchored = rule.endsWith("$");
  const parts = (anchored ? rule.slice(0, -1) : rule).split("*").map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`^${parts.join(".*?")}${anchored ? "$" : ""}`).test(path);
}

function allows(rules: Rule[], path: string): boolean {
  const best = rules
    .filter((r) => matches(r.path, path))
    .sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))[0];
  return best?.allow ?? true;
}

const PROHIBITS = /\b(no|not|never|prohibit(s|ed)?|forbid(s|den)?|without)\b/i;
const AI_OR_SCRAPING =
  /\b(scrap(e|es|ed|er|ing)|data[- ]?min(e|ing)|text and data mining|tdm|ai|artificial intelligence|llms?|large language models?|machine[- ]learning|rag|retrieval[- ]augmented)\b/i;

export function readRobots(txt: string, path: string): SiteVerdict {
  const { groups, comments, signals } = parse(txt);
  const own = rulesFor(groups, OUR_BOT);
  const isNamed = groups.some((g) => g.agents.includes(OUR_BOT));
  return {
    pathAllowed: allows(isNamed ? own : rulesFor(groups, "*"), path),
    aiBotsBlocked: AI_BOTS.filter((bot) => !allows(rulesFor(groups, bot.toLowerCase()), "/")),
    restrictions: [
      ...comments.filter((c) => PROHIBITS.test(c) && AI_OR_SCRAPING.test(c)),
      ...signals.filter((s) => /ai-input\s*=\s*no\b/i.test(s)),
    ],
  };
}

/** `ownerListed` is true when the owner added the site after seeing the warning. */
export function mayUse(v: SiteVerdict, ownerListed: boolean): boolean {
  return v.pathAllowed && (ownerListed || (v.aiBotsBlocked.length === 0 && v.restrictions.length === 0));
}
