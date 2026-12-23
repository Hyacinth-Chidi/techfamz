/**
 * The Humanize button: rewrites the words of a finished post and nothing else. Images, videos,
 * tables, code, buttons and link addresses are swapped for markers before the AI sees the text,
 * and an answer that loses one of them, or changes a fact, is refused.
 */
import sanitizeHtml from "sanitize-html";
import { aiHabits, unsupportedNumbers, unsupportedQuotes, type Habits } from "./checks.ts";
import { articleText, toArticleHtml, wordCount } from "./clean-html.ts";
import { AiFailError, type Ai } from "./openrouter.ts";
import { humanizePostPrompt } from "./prompts.ts";

export type Humanized = {
  html: string;
  before: Habits;
  after: Habits;
  /** Numbers that stand in the old text but not in the new one, for the owner to judge. */
  missing: string[];
};

const ATTEMPTS = 2;
/** A rewrite shorter than this part of the original has left things out. */
const SHORTEST = 0.6;
const MARKER = /\[\[KEEP-\d+\]\]/g;

/* ─── What the AI must not touch ─── */

const KEEP = new RegExp(
  [
    // The list under a writer's article
    /<h2\b[^>]*>Sources<\/h2>\s*<ul\b[^>]*>[\s\S]*?<\/ul>\s*$/,
    /<table\b[\s\S]*?<\/table>/,
    /<pre\b[\s\S]*?<\/pre>/,
    /<div\b[^>]*data-youtube-video[\s\S]*?<\/div>/,
    /<iframe\b[\s\S]*?<\/iframe>/,
    /<img\b[^>]*>/,
    /<hr\b[^>]*>/,
    /<code\b[^>]*>[\s\S]*?<\/code>/,
    /<a\b[^>]*data-custom-button[^>]*>[\s\S]*?<\/a>/,
    // Of an ordinary link only the address is kept: its words may change
    /<a\b[^>]*>/,
    /https?:\/\/[^\s<]+/,
  ]
    .map((part) => part.source)
    .join("|"),
  "gi"
);
const isBlock = (piece: string) => /^<(h2|table|pre|div|iframe|img|hr)\b/i.test(piece);
const isLink = (piece: string) => /^<a\b/i.test(piece) && !/<\/a>$/i.test(piece);
const markerOf = (index: number) => `[[KEEP-${index + 1}]]`;

export function protect(html: string): { html: string; kept: string[] } {
  const kept: string[] = [];
  const hidden = html.replace(KEEP, (piece) => {
    const marker = markerOf(kept.push(piece) - 1);
    if (isBlock(piece)) return `<p>${marker}</p>`;
    return isLink(piece) ? `<a href="${marker}">` : marker;
  });
  return { html: hidden, kept };
}

function putBack(html: string, marker: string, piece: string): string | null {
  const swap = (from: string | RegExp) => html.replace(from, () => piece);
  if (isLink(piece)) {
    const link = `<a href="${marker}">`;
    return html.includes(link) ? swap(link) : null;
  }
  if (!isBlock(piece)) return swap(marker);
  const literal = marker.replace(/[[\]]/g, "\\$&");
  const alone = new RegExp(`<p\\b[^>]*>\\s*${literal}\\s*</p>`);
  if (alone.test(html)) return swap(alone);
  if (new RegExp(`(^|</(p|h[1-6]|ul|ol|blockquote)>)\\s*${literal}`).test(html)) return swap(marker);
  // It ended up inside a sentence, so it goes right after that block
  const at = html.indexOf(marker);
  const rest = html.slice(at + marker.length);
  const end = /<\/(p|h[1-6]|ul|ol|blockquote)>/.exec(rest);
  const cut = end ? end.index + end[0].length : rest.length;
  return html.slice(0, at) + rest.slice(0, cut) + piece + rest.slice(cut);
}

/** Puts everything back, or returns null when a piece is missing, repeated or in the wrong place. */
export function restore(html: string, kept: string[]): string | null {
  if ([...(html.match(MARKER) ?? [])].sort().join() !== kept.map((_, i) => markerOf(i)).sort().join()) return null;
  return kept.reduce<string | null>((result, piece, i) => result && putBack(result, markerOf(i), piece), html);
}

/* ─── Reading and checking the answer ─── */

const BLOCKS = ["p", "h1", "h2", "h3", "h4", "h5", "h6"];

function readAnswer(answer: string): string {
  const text = answer.replace(/^\s*```\w*\s*\n/, "").replace(/\n\s*```\s*$/, "").trim();
  const start = text.search(/<(p|h[1-6]|ul|ol|blockquote)\b/i);
  const marker = text.search(/^\[\[KEEP-\d+\]\]/m);
  const first = start >= 0 && marker >= 0 ? Math.min(start, marker) : start;
  // A greeting before the article, or a remark after it, is not part of it
  const html = first < 0 ? toArticleHtml(text) : text.slice(first, Math.max(text.lastIndexOf(">") + 1, text.lastIndexOf("]]") + 2));
  return sanitizeHtml(html, {
    allowedTags: [...BLOCKS, "br", "strong", "em", "u", "s", "del", "mark", "blockquote", "ul", "ol", "li", "a"],
    allowedAttributes: { a: ["href"], ...Object.fromEntries(BLOCKS.map((tag) => [tag, ["style"]])) },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    transformTags: {
      b: "strong",
      i: "em",
      // The only links are the ones the post already had
      a: (_tag, attribs): sanitizeHtml.Tag => (/^\[\[KEEP-\d+\]\]$/.test(attribs.href ?? "") ? { tagName: "a", attribs: { href: attribs.href } } : { tagName: "span", attribs: {} }),
    },
  })
    .replace(/>\s*\n\s*</g, "><")
    .trim();
}

const headingLevels = (html: string) => [...html.matchAll(/<h([1-6])\b/gi)].map((m) => m[1]).join();

/** `problem` is for the owner, `advice` tells the AI what to do better. */
type Verdict = { problem: string; advice: string } | { problem: null; html: string; missing: string[] };

function judge(answer: string, o: { title: string; html: string }, hidden: { html: string; kept: string[] }): Verdict {
  const text = readAnswer(answer);
  const html = restore(text, hidden.kept);
  if (html === null) {
    const wrong = hidden.kept.map((_, i) => markerOf(i)).filter((m) => text.split(m).length !== 2);
    return { problem: "The AI lost or moved an image, table or link.", advice: `Use each marker exactly once, in its own place.${wrong.length > 0 ? ` These were missing or repeated: ${wrong.join(", ")}` : ""}` };
  }
  if (headingLevels(text) !== headingLevels(hidden.html)) {
    return { problem: "The AI added, removed or changed the level of headings.", advice: "Keep the same number of headings, at the same levels, in the same order." };
  }
  const [before, after] = [articleText(o.html), articleText(html)];
  const known = [o.title, before];
  const invented = [...unsupportedNumbers(after, known), ...unsupportedQuotes(after, known).map((quote) => `"${quote}"`)];
  if (invented.length > 0) {
    return { problem: `The AI changed a fact. This is not in your post: ${invented.join(", ")}.`, advice: `These are not in the article, so leave them out: ${invented.join(", ")}` };
  }
  if (wordCount(text) < wordCount(hidden.html) * SHORTEST) {
    return { problem: "The AI left out a large part of the text.", advice: "Keep every fact, and keep the length about the same." };
  }
  return { problem: null, html, missing: unsupportedNumbers(before, [after]) };
}

/** Asks a second time when the first answer is refused, then gives up. The post itself is never changed here. */
export async function humanizePost(o: { title: string; html: string; guide: string; ai: Ai }): Promise<Humanized> {
  const hidden = protect(o.html);
  const maxTokens = Math.min(24_000, Math.max(12_000, Math.ceil(hidden.html.length / 2)));
  let refused: { problem: string; advice: string } | null = null;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const prompt = humanizePostPrompt({ title: o.title, html: hidden.html, guide: o.guide, advice: refused?.advice ?? null });
    const verdict = judge((await o.ai.complete({ ...prompt, maxTokens })).text, o, hidden);
    if (verdict.problem === null) {
      return { html: verdict.html, missing: verdict.missing, before: aiHabits(articleText(o.html)), after: aiHabits(articleText(verdict.html)) };
    }
    refused = verdict;
  }
  throw new AiFailError(`${refused?.problem} Your post was not changed.`);
}
