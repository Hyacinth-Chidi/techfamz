/**
 * Checks that code can do better than an AI: copied sentences, facts that are not in the
 * sources, and the habits that make writing sound machine-made. All of them take plain text,
 * with one line per paragraph, heading or table row ("cell | cell").
 */
import { LIMITS } from "./config.ts";

const QUOTED = /["“”„]([^"“”„\n]{1,600})["“”]/g;

/** Lower-case words without punctuation, so formatting never hides a match. */
function wordsOf(text: string): string[] {
  return text.toLowerCase().normalize("NFKC").replace(/['’‘]/g, "").match(/[\p{L}\p{N}]+/gu) ?? [];
}

/* ─── Copying ─── */

/** Runs of copied words, outside quotation marks. */
export function copiedPhrases(text: string, sources: string[]): string[] {
  const size = LIMITS.copiedWords;
  const known = new Set<string>();
  for (const source of sources) {
    const words = wordsOf(source);
    for (let i = 0; i + size <= words.length; i++) known.add(words.slice(i, i + size).join(" "));
  }
  const found = new Set<string>();
  // A quote ends the run on both sides, so the words around it are never joined
  for (const part of text.split(QUOTED).filter((_, i) => i % 2 === 0)) {
    const words = wordsOf(part);
    let start = -1;
    for (let i = 0; i <= words.length; i++) {
      const copied = i + size <= words.length && known.has(words.slice(i, i + size).join(" "));
      if (copied && start < 0) start = i;
      if (!copied && start >= 0) {
        found.add(words.slice(start, i - 1 + size).join(" "));
        start = -1;
      }
    }
  }
  return [...found];
}

/* ─── Facts ─── */

const MAGNITUDE: Record<string, number> = {
  thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12, k: 1e3, m: 1e6, mn: 1e6, b: 1e9, bn: 1e9, tn: 1e12,
};
const NUMBER_WORDS = Object.fromEntries(
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty"
    .split(" ")
    .map((word, i): [string, number] => [word, i])
    .concat([["thirty", 30], ["forty", 40], ["fifty", 50], ["sixty", 60], ["seventy", 70], ["eighty", 80], ["ninety", 90], ["hundred", 100], ["dozen", 12]])
);
// Not part of a name such as GPT-5 or H100
const NUMBER = /(?<![\p{L}\p{N}.,]|\p{L}-)([$€£₦¥]\s?)?(\d[\d,]*(?:\.\d+)?)(?:\s?-?(thousand|million|billion|trillion|mn|bn|tn|k|m|b)\b)?(\s?%)?/giu;
const NUMBER_WORD = new RegExp(`\\b(${Object.keys(NUMBER_WORDS).join("|")})\\b(?:\\s+(thousand|million|billion|trillion)\\b)?`, "gi");

type Amount = { shown: string; values: number[] };

function amounts(text: string): Amount[] {
  return [...text.matchAll(NUMBER)].map(([shown, , digits, unit = ""]) => {
    const value = Number(digits.replaceAll(",", ""));
    const scaled = Number((value * (MAGNITUDE[unit.toLowerCase()] ?? 1)).toPrecision(12));
    // "5m" may be five metres, so a short unit counts both ways
    return { shown: shown.trim().replace(/,$/, ""), values: unit.length > 0 && unit.length < 3 ? [value, scaled] : [scaled] };
  });
}

/** Numbers in the text that no source gives, in any format. */
export function unsupportedNumbers(text: string, sources: string[]): string[] {
  const known = new Set<number>();
  for (const source of sources) {
    for (const amount of amounts(source)) amount.values.forEach((v) => known.add(v));
    for (const [, word, unit] of source.matchAll(NUMBER_WORD)) known.add(NUMBER_WORDS[word.toLowerCase()] * (unit ? MAGNITUDE[unit.toLowerCase()] : 1));
  }
  return [...new Set(amounts(text).filter((a) => !a.values.some((v) => known.has(v))).map((a) => a.shown))];
}

/** Quotations of two words or more that no source contains. */
export function unsupportedQuotes(text: string, sources: string[]): string[] {
  const known = sources.map((s) => ` ${wordsOf(s).join(" ")} `);
  const isKnown = (part: string) => known.some((k) => k.includes(` ${wordsOf(part).join(" ")} `));
  return [...text.matchAll(QUOTED)]
    .map((m) => m[1].trim())
    .filter((quote) => wordsOf(quote).length >= 2)
    // "..." and "[...]" mark words that were left out
    .filter((quote) => !quote.split(/\[[^\]]*\]|\.{3}|…/).filter((part) => wordsOf(part).length > 0).every(isKnown));
}

/** One form for an address, whatever its tracking codes or final slash. */
function plainUrl(address: string): string {
  if (!URL.canParse(address)) return address;
  const url = new URL(address);
  for (const name of [...url.searchParams.keys()]) if (name.startsWith("utm_")) url.searchParams.delete(name);
  return `${url.host.replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}${url.search}`;
}

export const sameAddress = (a: string, b: string) => plainUrl(a) === plainUrl(b);

export function foreignLinks(html: string, allowed: string[]): string[] {
  return [...html.matchAll(/<a\s[^>]*?href="([^"]*)"/gi)].map((m) => m[1]).filter((href) => !allowed.some((a) => sameAddress(a, href)));
}

/* ─── Stories ─── */

const COMMON_WORDS = new Set(
  "about after against also amid been before being could does first from have here into just latest makes more most over said says than that their them then there these they this those through under what when where which while will with would your news update today".split(" ")
);

/** The words that carry a headline's meaning, with simple endings removed: "signs" and "signed" become "sign". */
function keyWords(title: string): Set<string> {
  const isName = (w: string) => w.length < 4 && (/\d/.test(w) || new RegExp(`\\b${w.toUpperCase()}\\b`).test(title)) && w.length > 1;
  return new Set(
    wordsOf(title)
      .filter((w) => (w.length >= 4 && !COMMON_WORDS.has(w)) || isName(w))
      .map((w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w))
  );
}

/** True when two headlines report the same event. */
export function sameStory(a: string, b: string): boolean {
  const [x, y] = [keyWords(a), keyWords(b)];
  const shared = [...x].filter((w) => y.has(w)).length;
  const shorter = Math.min(x.size, y.size);
  // "UN chief warns on climate" and "UN chief warns on Sudan" share three words of four
  return shared >= 3 && (shared === shorter || (shared >= 4 && shared / shorter >= 0.7));
}

/** True when a page is about the story, and not a login wall or another article. */
export function isAbout(title: string, page: string): boolean {
  const wanted = keyWords(title);
  const found = keyWords(page);
  return wanted.size === 0 || [...wanted].filter((w) => found.has(w)).length / wanted.size >= 0.5;
}

/* ─── AI writing habits ─── */

export type Habits = {
  emDashes: number;
  notXButY: number;
  signOffs: number;
  listsOfThree: number;
  sceneSetting: number;
  stockPhrases: string[];
  words: number;
  sentences: number;
};

const NOT_X_BUT_Y = [
  /\bnot (only|just|merely|simply)\b.{1,140}?(\bbut\b|\bit['’]s\b|\bit is\b|\bthey['’]re\b|\balso\b)/i,
  /\b(isn['’]t|aren['’]t|wasn['’]t|is not|are not|was not) (just|only|merely|simply)\b/i,
  /\bnot\b[^,.;]{1,60}, but (rather|instead)\b/i,
  /\b(more than|goes beyond) (just|simply|merely)\b/i,
  /\b(isn['’]t|aren['’]t|wasn['’]t|not) [^.,;—]{1,50}(\s?—\s?|\s–\s|[,;] )(it['’]s|it is|it was|they['’]re|they are|that['’]s)\b/i,
];
const SIGN_OFF =
  /\b(in conclusion|final thoughts|to sum up|in summary|wrapping up|key takeaways|only time will tell|time will tell|stay tuned|one thing is (clear|certain)|the future (is|looks) bright)\b|^(the )?(conclusion|bottom line|takeaways?|looking ahead|the road ahead)\b/i;
/** A last sentence that sums up instead of adding something. */
const EMPTY_ENDING = /^(ultimately|in the end|overall|all in all|as [^,.]{1,60} continues? to)\b/i;
const SCENE_SETTING =
  /^(in (today['’]s|an? (bold|major|landmark|surprising|significant|groundbreaking|historic|remarkable) (move|step|shift)|(the|a|an|this) [^,.]{0,40}\b(world|era|age|landscape|realm)( of|,| where))|imagine (a|an|if|being|having)\b|gone are the days|have you ever|as (technology|ai|artificial intelligence|the world) (continues|evolves|advances))/i;
const STOCK_PHRASES = [
  "game-changer", "game changer", "game-changing", "delve", "ever-evolving", "ever-changing", "fast-paced", "rapidly evolving", "seamless",
  "cutting-edge", "revolutioni[sz]e", "a testament to", "pav(?:e|es|ed|ing) the way", "at the forefront", "underscores the", "highlights the importance",
  "tapestry", "plays? a (?:crucial|vital|pivotal|key) role", "groundbreaking", "transformative", "it(?:'|’)s (?:also )?worth noting", "it is (?:also )?(?:important|worth) (?:to note|noting)", "the goal is simple",
  "represents? (?:a|another) (?:[a-z]+ )?(?:milestone|step)",
  "marks a (?:significant|major|new|pivotal)", "significant (?:milestone|step forward)", "supercharge", "look no further", "buckle up", "unlock(?:s|ing)? (?:the |new |its |their )?(?:full )?(?:potential|opportunities)",
  "industry experts", "experts (?:say|believe|agree)", "many believe", "sparked (?:debate|conversations?)", "the possibilities are endless",
].map((phrase) => new RegExp(`\\b${phrase}`, "gi"));

const ITEM = String.raw`[\w$€£₦%'’-]+(?: [\w$€£₦%'’-]+){0,3}`;
const LIST_OF_THREE = new RegExp(`(?:^|[^,\\w] ?|\\b)${ITEM}, ${ITEM},? (?:and|or) [\\w$€£₦]`, "i");
const LONGER_LIST = new RegExp(`${ITEM}, ${ITEM}, ${ITEM},? (?:and|or) [\\w$€£₦]`, "i");

export function aiHabits(text: string): Habits {
  // What people said and what a table holds is not the writer's style
  const lines = text
    .split("\n")
    .filter((line) => !line.includes(" | "))
    .map((line) => line.replace(QUOTED, "“”").trim())
    .filter(Boolean);
  const own = lines.join("\n");
  const sentences = lines.flatMap((line) => line.split(/(?<=[.!?]['’”)]?)\s+(?=[\p{Lu}\d“"$€£₦])/u));
  const count = (test: (sentence: string) => boolean) => sentences.filter(test).length;
  return {
    emDashes: (own.match(/—|\s–\s|\s--\s/g) ?? []).length,
    notXButY: count((s) => NOT_X_BUT_Y.some((pattern) => pattern.test(s))),
    signOffs: count((s) => SIGN_OFF.test(s)) + (EMPTY_ENDING.test(sentences.at(-1) ?? "") ? 1 : 0),
    listsOfThree: count((s) => LIST_OF_THREE.test(s) && !LONGER_LIST.test(s)),
    sceneSetting: sentences.slice(0, 2).filter((s) => SCENE_SETTING.test(s)).length,
    stockPhrases: [...new Set(STOCK_PHRASES.flatMap((pattern) => own.match(pattern) ?? []).map((p) => p.toLowerCase()))],
    words: wordsOf(text).length,
    sentences: sentences.length,
  };
}

/** What to fix, in plain English. Empty when the writing is fine. */
export function overLimit(h: Habits): string[] {
  const lists = Math.max(1, Math.floor(h.sentences / 12));
  const reasons: string[] = [];
  if (h.emDashes > 1) reasons.push(`${h.emDashes} long dashes. Use at most 1.`);
  if (h.notXButY > 1) reasons.push(`${h.notXButY} sentences like "not only X, but Y". Use at most 1.`);
  if (h.signOffs > 0) reasons.push('A sign-off such as "Conclusion" or "Only time will tell". End on a fact.');
  if (h.sceneSetting > 0) reasons.push("The opening sets a scene. Start with the news.");
  if (h.listsOfThree > lists) reasons.push(`${h.listsOfThree} lists of three. Use at most ${lists}.`);
  if (h.stockPhrases.length > 0) reasons.push(`Stock phrases: ${h.stockPhrases.join(", ")}.`);
  return reasons;
}
