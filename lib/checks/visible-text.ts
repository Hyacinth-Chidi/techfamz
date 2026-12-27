/** Reads the text of a page the way a visitor does, to prove that a change of design lost nothing. */
import { Parser } from "htmlparser2";

const SKIPPED = new Set(["head", "script", "style", "noscript", "template", "svg", "iframe"]);
/** Tags that stand inside a sentence. */
const INLINE = new Set(["span", "em", "strong", "b", "i", "u", "s", "del", "mark", "small", "sub", "sup", "code", "time", "abbr", "br", "wbr", "img"]);
/** A link inside one of these is part of its sentence. Elsewhere it is a menu item or a button. */
const SENTENCE = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "td", "th", "dd", "dt"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

/** The blocks of text on a page, in the order of the HTML. */
export function visibleText(html: string): string[] {
  const blocks: string[] = [];
  const open: { name: string; skip: boolean }[] = [];
  let text = "";
  const flush = () => {
    const clean = text.replace(/\s+/g, " ").trim();
    if (clean) blocks.push(clean);
    text = "";
  };
  const isInline = (name: string) => INLINE.has(name) || (name === "a" && open.some((t) => SENTENCE.has(t.name)));

  const parser = new Parser({
    onopentag(name, attributes) {
      if (!isInline(name)) flush();
      if (name === "br") text += " ";
      if (VOID.has(name)) return;
      // React streams late parts in <div hidden id="S:0"> and then moves them into the page
      const hidden = "hidden" in attributes && !/^S:/.test(attributes.id ?? "");
      open.push({ name, skip: SKIPPED.has(name) || hidden || (open.at(-1)?.skip ?? false) });
    },
    ontext(part) {
      if (!open.at(-1)?.skip) text += part;
    },
    onclosetag(name) {
      if (VOID.has(name)) return;
      open.pop();
      if (!isInline(name)) flush();
    },
  });
  parser.write(html);
  parser.end();
  flush();
  return blocks;
}

const plain = (text: string) => text.replace(/\s+/g, " ").trim().toLowerCase();

/** The blocks of `before` that `after` no longer says, or says fewer times. */
export function missingText(before: string[], after: string[]): string[] {
  const join = (blocks: string[]) => ` ${blocks.map(plain).join("  ")} `.replace(/ +/g, " ");
  const [old, now] = [join(before), join(after)];
  const count = (page: string, block: string) => {
    let found = 0;
    // The space after one block is also the space before the next
    for (let at = page.indexOf(` ${block} `); at !== -1; at = page.indexOf(` ${block} `, at + block.length + 1)) found++;
    return found;
  };

  const left = new Map<string, number>();
  return before.filter((block) => {
    const key = plain(block);
    if (!left.has(key)) left.set(key, count(old, key) - count(now, key));
    const more = left.get(key) ?? 0;
    left.set(key, more - 1);
    return more > 0;
  });
}
