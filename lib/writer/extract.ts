import { Parser, type Handler } from "htmlparser2";

/**
 * Article text from a web page, read as a stream. Building a full page tree took about eight
 * times the memory in tests on real articles, for the same text.
 */

const words = (list: string) => new Set(list.split(" "));
const IGNORED = words("script style svg noscript template iframe nav footer aside form button select figure figcaption header dialog");
const TEXT_BLOCKS = words("p h2 h3 h4 li blockquote pre tr");
const EMPTY_TAGS = words("area base br col embed hr img input link meta source track wbr");
const ENOUGH_TEXT = 600;
/** Browsers stop at 512. The parser slows down with depth, so a hostile page could freeze the site. */
const MAX_DEPTH = 1000;
const TOO_DEEP = Symbol("too deep");

/** Reads HTML as a stream, and stops early when tags are nested absurdly deep. */
function read(html: string, handler: Partial<Handler>) {
  let depth = 0;
  const parser = new Parser({
    ...handler,
    onopentag(name, attributes, isImplied) {
      if (!EMPTY_TAGS.has(name) && ++depth > MAX_DEPTH) throw TOO_DEEP;
      handler.onopentag?.(name, attributes, isImplied);
    },
    onclosetag(name, isImplied) {
      if (!EMPTY_TAGS.has(name)) depth--;
      handler.onclosetag?.(name, isImplied);
    },
  });
  try {
    parser.write(html);
    parser.end();
  } catch (error) {
    if (error !== TOO_DEEP) throw error;
  }
}

type Block = { tag: string; text: string; links: string[]; linkedChars: number; cells: number; article: number; inMain: boolean };

/** `links` are only those inside the article's own text, not menus, adverts or related stories. */
export function extractArticle(html: string): { title: string; text: string; links: string[] } {
  const blocks: Block[] = [];
  let block: Block | null = null;
  let socialTitle = "";
  let pageTitle = "";
  let inTitle = false;
  let ignoring = 0;
  let linkDepth = 0;
  let articleDepth = 0;
  let articleCount = 0;
  let mainDepth = 0;
  let rowDepth = 0;

  const finishBlock = () => {
    if (!block) return;
    block.text = block.text.replace(/\s+/g, " ").trim();
    if (block.text) blocks.push(block);
    block = null;
  };

  read(html, {
    onopentag(name, attributes) {
      if (name === "br" && block) block.text += " ";
      if (name === "meta" && attributes.property === "og:title") socialTitle ||= attributes.content ?? "";
      if (EMPTY_TAGS.has(name)) return;
      if (IGNORED.has(name)) ignoring++;
      if (ignoring > 0) return;
      if (name === "title") inTitle = true;
      if (name === "a") {
        linkDepth++;
        if (block && attributes.href) block.links.push(attributes.href);
      }
      if (name === "main") mainDepth++;
      if (name === "article" && articleDepth++ === 0) articleCount++;
      if (name === "tr") rowDepth++;
      // A table row stays one block, written as "cell | cell", so its numbers keep their meaning
      if (block?.tag === "tr" && name !== "tr") {
        if (name === "td" || name === "th") block.text += block.cells++ > 0 ? " | " : "";
        else if (TEXT_BLOCKS.has(name)) block.text += " ";
      } else if (TEXT_BLOCKS.has(name)) {
        finishBlock();
        block = { tag: name, text: "", links: [], linkedChars: 0, cells: 0, article: articleDepth > 0 ? articleCount : 0, inMain: mainDepth > 0 };
      }
    },
    ontext(text) {
      if (inTitle) pageTitle += text;
      if (ignoring > 0 || !block) return;
      block.text += text;
      if (linkDepth > 0) block.linkedChars += text.length;
    },
    onclosetag(name) {
      if (EMPTY_TAGS.has(name)) return;
      if (IGNORED.has(name)) {
        ignoring = Math.max(0, ignoring - 1);
        return;
      }
      if (ignoring > 0) return;
      if (name === "title") inTitle = false;
      if (name === "a") linkDepth = Math.max(0, linkDepth - 1);
      if (name === "main") mainDepth = Math.max(0, mainDepth - 1);
      if (name === "article") articleDepth = Math.max(0, articleDepth - 1);
      if (name === "tr") rowDepth = Math.max(0, rowDepth - 1);
      if (TEXT_BLOCKS.has(name) && (name === "tr" || rowDepth === 0)) finishBlock();
    },
  });
  finishBlock();

  const useful = blocks.filter((b) => {
    if (b.linkedChars >= b.text.length / 2) return false;
    if (b.tag === "p") return b.text.length >= 25;
    if (b.tag === "tr") return b.cells > 1 || b.text.length >= 40;
    return b.tag !== "li" || b.text.length >= 40;
  });
  const size = (list: Block[]) => list.reduce((sum, b) => sum + b.text.length, 0);
  const articles = Map.groupBy(useful, (b) => b.article);
  articles.delete(0); // text outside any article
  const longest = [...articles.values()].map((list) => ({ list, size: size(list) })).sort((a, b) => b.size - a.size)[0]?.list ?? [];
  const main = useful.filter((b) => b.inMain);
  const chosen = size(longest) > ENOUGH_TEXT ? longest : size(main) > ENOUGH_TEXT ? main : useful;
  return {
    title: (socialTitle || pageTitle).replace(/\s+/g, " ").trim(),
    text: joinBlocks(chosen),
    links: [...new Set(chosen.flatMap((b) => b.links))],
  };
}

/** Blank lines between blocks, but table rows directly under each other. */
function joinBlocks(blocks: Block[]): string {
  return blocks.map((b, i) => (i === 0 ? "" : b.tag === "tr" && blocks[i - 1].tag === "tr" ? "\n" : "\n\n") + b.text).join("");
}

/** Every word of a small piece of HTML, such as a feed summary. */
export function plainText(html: string): string {
  let text = "";
  read(html, {
    onopentag: (name) => {
      if (TEXT_BLOCKS.has(name) || name === "br") text += " ";
    },
    ontext: (t) => {
      text += t;
    },
  });
  return text.replace(/\s+/g, " ").trim();
}
