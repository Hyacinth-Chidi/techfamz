/**
 * One article, step by step. Each call to advance() does one step and returns the run, so a
 * run can be saved in between, continue after a failure, and never hold the server for long.
 */
import slugify from "slugify";
import { aiHabits, copiedPhrases, foreignLinks, isAbout, overLimit, sameAddress, sameStory, unsupportedNumbers, unsupportedQuotes } from "./checks.ts";
import { articleText, cleanArticleHtml, escapeHtml, hideTables, showTables, wordCount } from "./clean-html.ts";
import { LIMITS } from "./config.ts";
import { confirms, isOfficial, mayFollow, originalLinks, relatedHeadlines, sameSite, siteOf, storyMatcher } from "./evidence.ts";
import { AiFailError, AiWaitError, type Ai } from "./openrouter.ts";
import { factCheckPrompt, fixPrompt, humanizePrompt, pickPrompt, readDraft, readJsonArray, readPassages, rewordPrompt, writePrompt, type Draft } from "./prompts.ts";
import { fitsTheBlog } from "./technology.ts";
import type { Headline, Page, Source, Topic, Voice } from "./types.ts";

export type { Draft } from "./prompts.ts";
export type Step = "collect" | "pick" | "research" | "write" | "humanize" | "check" | "save";
export type Candidate = { headlineId: string; topicId: string; title: string; url: string; publishedAt: string; voice: Voice };
/** What a session looked at, kept after it ends, so the owner can see why a story was not used. */
export type Report = { headlines: number; tried: { title: string; why: string }[] };
export type RunState = { report?: Report; rankings?: number; candidates?: Candidate[]; chosen?: Candidate; sources?: Source[]; draft?: Draft };
export type Run = {
  id: string;
  slot: string;
  trigger: "schedule" | "manual";
  status: "running" | "waiting" | "saved" | "skipped" | "failed";
  step: Step;
  state: RunState;
  attempts: number;
  requests: number;
  costUsd: number;
  modelsUsed: string[];
  warnings: string[];
  note: string | null;
  postId: string | null;
};

export type PipelineStore = {
  /** Headlines published since a time, newest first, from topics that are switched on. */
  headlinesSince(d: Date): Promise<Headline[]>;
  lastSessionAt(): Promise<Date | null>;
  /** Titles of posts and past runs, so a deleted draft is not written again. */
  coveredTitles(since: Date): Promise<string[]>;
  topics(): Promise<Topic[]>;
  topicIdsWrittenToday(): Promise<string[]>;
  waitingDrafts(): Promise<number>;
  slugExists(slug: string): Promise<boolean>;
  createDraft(d: Draft & { slug: string; category: string }): Promise<string>;
};

export type Deps = {
  store: PipelineStore;
  ai: Ai;
  collect(): Promise<void>;
  /** The article on a page, or null when it cannot or may not be read. */
  readPage(url: string): Promise<Page | null>;
  guide: string;
  maxWaiting: number;
  searchEnabled: boolean;
  now(): Date;
};

const MAX_TOKENS = { pick: 4000, article: 12_000, check: 6000 };
const SOURCE_CHARS = 12_000;
const MIN_SOURCE_WORDS = 80;
const SLUG_CHARS = 80;
const ENOUGH_SITES = 3;
const HOUR = 3_600_000;

const skip = (run: Run, note: string) => {
  run.status = "skipped";
  run.note = note;
};

/** Why a session ends without a story, once there are no more to try. */
function skipWithoutStory(run: Run) {
  const checked = run.state.report?.tried.length ?? 0;
  if (checked === 0) return skip(run, "No good new technology story");
  skip(run, checked === 1 ? "The one story it checked could not be confirmed by a second website" : `None of the ${checked} stories it checked could be confirmed by a second website`);
}

/* ─── Steps ─── */

async function collect(run: Run, deps: Deps) {
  if (run.trigger === "schedule") {
    const waiting = await deps.store.waitingDrafts();
    if (waiting >= deps.maxWaiting) return skip(run, `${waiting === 1 ? "1 draft is" : `${waiting} drafts are`} already waiting for you`);
  }
  await deps.collect();
  run.step = "pick";
}

async function pick(run: Run, deps: Deps, ai: Ai) {
  const now = deps.now();
  const lookBack = new Date(now.getTime() - LIMITS.quietTopicHours * HOUR);
  const [topics, recent, lastSession, covered, writtenToday] = await Promise.all([
    deps.store.topics(),
    deps.store.headlinesSince(lookBack),
    deps.store.lastSessionAt(),
    deps.store.coveredTitles(new Date(now.getTime() - LIMITS.coveredDays * 24 * HOUR)),
    deps.store.topicIdsWrittenToday(),
  ]);
  const tried = run.state.report?.tried ?? [];
  const used = [...covered, ...tried.map((t) => t.title)];
  const unused = recent.filter((h) => !used.some((title) => title === h.title || sameStory(title, h.title)));
  const groups = topics
    .map((topic) => {
      const all = unused.filter((h) => h.topicId === topic.id && fitsTheBlog(h, topic)).sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
      const fresh = all.filter((h) => !lastSession || h.publishedAt >= lastSession);
      return { topic, headlines: (fresh.length >= LIMITS.quietTopicHeadlines ? fresh : all).slice(0, LIMITS.headlinesPerTopic) };
    })
    .filter((g) => g.headlines.length > 0);
  const offered = groups.flatMap((g) => g.headlines);
  run.state.report ??= { headlines: offered.length, tried: [] };
  if (offered.length === 0) return skipWithoutStory(run);

  const reportsOf = storyMatcher(recent);
  const hint = (h: Headline) => {
    const others = [...new Set(reportsOf(h).map((other) => siteOf(other.url)))].slice(0, 3);
    return others.length > 0 ? `also on ${others.join(", ")}` : isOfficial(h.url) ? "own announcement" : "";
  };

  const names = topics.filter((t) => writtenToday.includes(t.id)).map((t) => t.name);
  const { text } = await ai.complete({ ...pickPrompt({ groups, hint, covered: covered.slice(0, 100), writtenToday: names, now }), maxTokens: MAX_TOKENS.pick });
  const answers = readJsonArray(text) as { id?: unknown; voice?: unknown }[];
  const named = new Set<Headline>();
  const candidates = answers.flatMap((a): Candidate[] => {
    const h = offered[Number(a?.id) - 1];
    if (!h || named.has(h)) return [];
    named.add(h);
    return [{ headlineId: h.id, topicId: h.topicId, title: h.title, url: h.url, publishedAt: h.publishedAt.toISOString(), voice: a.voice === "reporter" ? "reporter" : "friend" }];
  });
  if (candidates.length === 0) return skipWithoutStory(run);
  run.state.candidates = candidates.slice(0, LIMITS.rankedStories);
  run.state.rankings = (run.state.rankings ?? 0) + 1;
  run.step = "research";
}

/**
 * Tries one story per call. Everything here is free, except one search for a story that is
 * already good enough to be written, so a session without an article costs nothing.
 */
async function research(run: Run, deps: Deps, ai: Ai) {
  const [story, ...others] = run.state.candidates ?? [];
  const report = (run.state.report ??= { headlines: 0, tried: [] });
  if (!story) {
    if ((run.state.rankings ?? LIMITS.rankings) >= LIMITS.rankings) return skipWithoutStory(run);
    run.step = "pick";
    return;
  }

  const sources: Source[] = [];
  let pagesRead = 0;
  const sites = () => sources.reduce<string[]>((list, s) => (list.some((site) => sameSite(site, s.site)) ? list : [...list, s.site]), []);
  const wantsMore = () => sites().length < ENOUGH_SITES;
  /** Keeps a page that is long enough and about this story. */
  const add = (url: string, title: string, text: string) => {
    if (sources.some((s) => sameAddress(s.url, url)) || text.split(/\s+/).length < MIN_SOURCE_WORDS || !isAbout(story.title, `${title} ${text.slice(0, 3000)}`)) return false;
    sources.push({ url, site: siteOf(url), title, text: text.slice(0, SOURCE_CHARS) });
    return true;
  };
  const open = async (url: string): Promise<Page | null> => {
    if (pagesRead >= LIMITS.maxPages || sources.some((s) => sameAddress(s.url, url))) return null;
    pagesRead++;
    return deps.readPage(url);
  };
  const addFrom = async (url: string, title: string) => {
    const page = await open(url);
    // A link can lead on to another website, with its own rules
    if (page && mayFollow(page.url) && confirms(sources[0].text, page.text)) add(page.url, page.title || title, page.text);
  };

  const recent = await deps.store.headlinesSince(new Date(deps.now().getTime() - LIMITS.quietTopicHours * HOUR));
  const headline = recent.find((h) => h.id === story.headlineId);
  const own = await open(story.url);
  const readable = (own && add(own.url, own.title || story.title, own.text)) || (headline?.fullText && add(story.url, story.title, headline.fullText));

  if (readable) {
    for (const h of headline ? relatedHeadlines(headline, recent) : []) {
      if (!wantsMore()) break;
      if (!h.fullText || !add(h.url, h.title, h.fullText)) {
        const page = await open(h.url);
        if (page) add(page.url, page.title || h.title, page.text);
      }
    }
    for (const link of originalLinks(own?.links ?? [], own?.url ?? story.url)) if (wantsMore()) await addFrom(link, story.title);
  }

  const confirmed = sites().length >= LIMITS.minSources;
  const standsAlone = isOfficial(story.url) && sources.some((s) => s.text.split(/\s+/).length >= LIMITS.officialMinWords);
  if (!confirmed && !standsAlone) {
    const site = siteOf(story.url);
    const why = !readable ? "The page could not be read" : `Only ${site} has it${isOfficial(story.url) ? ", and its text is short" : ""}`;
    report.tried.push({ title: story.title, why });
    run.state.candidates = others;
    return;
  }

  if (!confirmed && deps.searchEnabled) {
    const topic = (await deps.store.topics()).find((t) => t.id === story.topicId);
    // The article is written either way, but the owner should know why nothing was added
    const hits = await ai.search(story.title, topic?.searchSites ?? []).then((r) => r.hits, (error) => {
      if (!(error instanceof AiFailError || error instanceof AiWaitError)) throw error;
      run.warnings.push(`Web search did not work: ${error.message}`);
      return [];
    });
    for (const hit of hits) if (wantsMore()) await addFrom(hit.url, hit.title);
  }
  if (sites().length < LIMITS.minSources) run.warnings.push(`The only source is the announcement on ${siteOf(story.url)} itself. No other website confirms it yet.`);
  run.state = { report, chosen: story, sources };
  run.step = "write";
}

function readArticle(answer: string): Draft {
  const draft = readDraft(answer);
  const html = cleanArticleHtml(draft.html);
  if (!draft.title || wordCount(html) < LIMITS.bodyFailWords) throw new AiFailError("The article was far too short.");
  return { ...draft, html };
}

async function write(run: Run, deps: Deps, ai: Ai) {
  const { chosen, sources } = needed(run);
  const topic = (await deps.store.topics()).find((t) => t.id === chosen.topicId);
  const prompt = writePrompt({ story: chosen.title, publishedAt: new Date(chosen.publishedAt), topic: topic?.name ?? "News", sources, now: deps.now() });
  run.state.draft = readArticle((await ai.complete({ ...prompt, maxTokens: MAX_TOKENS.article })).text);
  run.step = "humanize";
}

async function humanize(run: Run, deps: Deps, ai: Ai) {
  const { chosen, draft } = needed(run);
  const hidden = hideTables(draft.html);
  const prompt = humanizePrompt({ draft: { ...draft, html: hidden.html }, guide: deps.guide, voice: chosen.voice });
  const rewritten = readArticle((await ai.complete({ ...prompt, maxTokens: MAX_TOKENS.article })).text);
  const shown = showTables(rewritten.html, hidden.tables);
  if (shown.lost > 0) run.warnings.push("A table was moved to the end of the article. Check its place.");
  run.state.draft = { ...rewritten, html: shown.html };
  run.step = "check";
}

/** Everything code can find wrong, in words that both the owner and the AI understand. */
function problemsIn(draft: Draft, sources: Source[], dates: Date[]): string[] {
  const parts = [draft.title, draft.excerpt, articleText(draft.html)];
  const text = parts.join("\n");
  // The run's own dates count as known, so "23 December 2026" is never questioned
  const known = [...sources.map((s) => `${s.title}\n${s.text}`), ...dates.map((d) => `${d.getUTCDate()} ${d.getUTCFullYear()}`)];
  return [
    ...parts.flatMap((part) => copiedPhrases(part, known)).map((p) => `Copied from a source: "${p}"`),
    ...unsupportedNumbers(text, known).map((n) => `Number not found in the sources: ${n}`),
    ...unsupportedQuotes(text, known).map((q) => `Quote not found in the sources: "${q}"`),
    ...foreignLinks(draft.html, sources.map((s) => s.url)).map((l) => `Link that is not one of the sources: ${l}`),
    ...overLimit(aiHabits(articleText(draft.html))).map((h) => `Writing style: ${h}`),
    ...(draft.title.length > LIMITS.titleMax ? [`The title has ${draft.title.length} characters. Search results cut it after about ${LIMITS.titleMax}.`] : []),
    ...(draft.excerpt.length < LIMITS.excerptMin ? [`The excerpt has ${draft.excerpt.length} characters. It should have ${LIMITS.excerptMin} to ${LIMITS.excerptMax}.`] : []),
  ];
}

type Claim = { sentence: string; why: string; verdict?: string };

async function findClaims(run: Run, ai: Ai, draft: Draft, sources: Source[]): Promise<Claim[]> {
  try {
    const { text } = await ai.complete({ ...factCheckPrompt({ article: `${draft.title}\n${articleText(draft.html)}`, sources }), maxTokens: MAX_TOKENS.check });
    return (readJsonArray(text) as Partial<Claim>[])
      // Small models also list the sentences they agree with
      .filter((c) => typeof c?.sentence === "string" && c.sentence.trim() && !/^\s*supported/i.test(String(c.verdict ?? "")))
      .slice(0, 10)
      .map((c) => ({ sentence: String(c.sentence).trim(), why: String(c.why ?? "").trim() }));
  } catch (error) {
    // The article is ready, so after the last try the owner gets it with a clear warning
    if (!(error instanceof AiFailError) || run.attempts + 1 < LIMITS.attemptsPerStep) throw error;
    run.warnings.push("The AI fact check did not work this time. Check the facts yourself.");
    return [];
  }
}

const links = (html: string) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]).join();

/** True when new words say the same: no number, quotation or link changed, and nothing big left out. */
function saysTheSame(before: string, after: string): boolean {
  const [old, fresh] = [articleText(before), articleText(after)];
  const changed = [
    ...unsupportedNumbers(fresh, [old]), ...unsupportedNumbers(old, [fresh]),
    ...unsupportedQuotes(fresh, [old]), ...unsupportedQuotes(old, [fresh]),
  ];
  const size = wordCount(after) / wordCount(before);
  return changed.length === 0 && links(before) === links(after) && size >= 0.6 && size <= 1.6;
}

/** Asks once for new words for each passage that still repeats a source, and keeps the ones that are safe. */
async function rewordCopies(ai: Ai, draft: Draft, sources: Source[]): Promise<Draft> {
  const known = sources.map((s) => `${s.title}\n${s.text}`);
  const copied = (html: string) => copiedPhrases(articleText(html), known);
  const passages = [...new Set(hideTables(draft.html).html.match(/<(p|li)>[\s\S]*?<\/\1>/g))].filter((html) => copied(html).length > 0);
  if (passages.length === 0) return draft;
  try {
    const { text } = await ai.complete({ ...rewordPrompt(passages.map((html) => ({ html, copied: copied(html) }))), maxTokens: MAX_TOKENS.article });
    const answers = readPassages(text);
    const html = passages.reduce((article, old, i) => {
      const inner = cleanArticleHtml(answers.get(i + 1) ?? "").replace(/<\/?(p|li|ul|ol)>/g, " ").trim();
      const fresh = old.startsWith("<li>") ? `<li>${inner}</li>` : `<p>${inner}</p>`;
      const better = !/<(h\d|table|blockquote)/.test(inner) && copied(fresh).length < copied(old).length && saysTheSame(old, fresh);
      return better ? article.replace(old, () => fresh) : article;
    }, draft.html);
    return { ...draft, html };
  } catch (error) {
    // The article is ready. The owner sees a warning for each passage that was left
    if (error instanceof AiFailError || error instanceof AiWaitError) return draft;
    throw error;
  }
}

async function check(run: Run, deps: Deps, ai: Ai) {
  const { chosen, sources, draft } = needed(run);
  const dates = [deps.now(), new Date(chosen.publishedAt)];
  const claims = await findClaims(run, ai, draft, sources);
  const describe = (c: Claim) => `Check this claim: "${c.sentence}" ${c.why}`.trim();
  const problems = [...problemsIn(draft, sources, dates), ...claims.map(describe)];

  let final = draft;
  if (problems.length > 0) {
    try {
      const prompt = fixPrompt({ draft, problems, sources, voice: chosen.voice, guide: deps.guide });
      final = readArticle((await ai.complete({ ...prompt, maxTokens: MAX_TOKENS.article })).text);
    } catch (error) {
      if (!(error instanceof AiFailError)) throw error;
    }
    const squash = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    // Read before the rewording, which changes a doubtful sentence but does not make it true
    const text = squash(articleText(final.html));
    final = await rewordCopies(ai, final, sources);
    if (hideTables(final.html).tables.length < hideTables(draft.html).tables.length) run.warnings.push("A table was removed while a problem was being fixed.");
    run.warnings.push(...problemsIn(final, sources, dates), ...claims.filter((c) => text.includes(squash(c.sentence))).map(describe));
  }
  run.state.draft = final;
  run.step = "save";
}

async function save(run: Run, deps: Deps) {
  const { chosen, sources, draft } = needed(run);
  const topic = (await deps.store.topics()).find((t) => t.id === chosen.topicId);
  const list = sources.map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.title || s.site)}</a> (${escapeHtml(s.site)})</li>`).join("");
  const html = `${cleanArticleHtml(draft.html, sources.map((s) => s.url))}<h2>Sources</h2><ul>${list}</ul>`;

  const full = slugify(draft.title, { lower: true, strict: true });
  const base = (full.length > SLUG_CHARS ? full.slice(0, full.lastIndexOf("-", SLUG_CHARS)) : full) || "article";
  let slug = base;
  for (let n = 2; await deps.store.slugExists(slug); n++) slug = `${base}-${n}`;

  run.postId = await deps.store.createDraft({ title: draft.title, excerpt: draft.excerpt, html, slug, category: topic?.postCategory ?? "News" });
  run.status = "saved";
  run.state = { report: run.state.report };
}

function needed(run: Run) {
  const { chosen, sources, draft } = run.state;
  if (!chosen || !sources) throw new Error(`Run ${run.id} has no story at step ${run.step}`);
  return { chosen, sources, draft: draft as Draft };
}

const STEPS: Record<Step, (run: Run, deps: Deps, ai: Ai) => Promise<void>> = { collect, pick, research, write, humanize, check, save };

/** Counts requests and cost on the run, including the ones that fail. */
export function counted(run: Pick<Run, "requests" | "costUsd" | "modelsUsed">, ai: Ai): Ai {
  const count = async <T extends { model: string; costUsd: number }>(call: () => Promise<T>): Promise<T> => {
    try {
      const reply = await call();
      // Without a model that can search, nothing was sent
      if (reply.model) run.requests++;
      run.costUsd += reply.costUsd;
      if (reply.model && !run.modelsUsed.includes(reply.model)) run.modelsUsed.push(reply.model);
      return reply;
    } catch (error) {
      if (error instanceof AiFailError) {
        run.requests++;
        run.costUsd += error.costUsd;
      }
      throw error;
    }
  };
  return { complete: (p) => count(() => ai.complete(p)), search: (query, sites) => count(() => ai.search(query, sites)) };
}

export async function advance(run: Run, deps: Deps): Promise<Run> {
  if (run.status !== "running" && run.status !== "waiting") return run;
  const next: Run = { ...structuredClone(run), status: "running", note: null };
  const usage = () => ({ requests: next.requests, costUsd: next.costUsd, modelsUsed: next.modelsUsed });
  try {
    await STEPS[run.step](next, deps, counted(next, deps.ai));
    next.attempts = 0;
    return next;
  } catch (error) {
    // The step starts again from what was saved before it, but its cost is kept
    if (error instanceof AiWaitError) return { ...run, ...usage(), status: "waiting", note: error.message };
    if (!(error instanceof AiFailError)) console.error(`AI writer: step "${run.step}" failed`, error);
    const attempts = run.attempts + 1;
    const note = error instanceof AiFailError ? error.message : "Something went wrong on the server.";
    return { ...run, ...usage(), attempts, note, status: attempts >= LIMITS.attemptsPerStep ? "failed" : "running" };
  }
}
