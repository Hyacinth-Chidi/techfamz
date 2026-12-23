/** The HTML an article may contain, and helpers for text and tables. */
import sanitizeHtml from "sanitize-html";
import { sameAddress } from "./checks.ts";

const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
export { escapeHtml };

/* ─── Markdown: some models answer in it whatever they are told ─── */

function inlineMarkdown(text: string): string {
  return escapeHtml(text)
    // The address may also be a marker (see humanize-post.ts)
    .replace(/\[([^\]]+)\]\((https?:[^\s)]+|\[\[KEEP-\d+\]\])\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/g, "<em>$1</em>");
}

function markdownTable(rows: string[]): string {
  const cells = (row: string) => row.replace(/^\s*\||\|\s*$/g, "").split("|").map((c) => inlineMarkdown(c.trim()));
  const line = (row: string, tag: string) => `<tr>${cells(row).map((c) => `<${tag}>${c}</${tag}>`).join("")}</tr>`;
  const body = rows.slice(1).filter((row) => !/^[\s|:-]+$/.test(row));
  return `<table><thead>${line(rows[0], "th")}</thead><tbody>${body.map((row) => line(row, "td")).join("")}</tbody></table>`;
}

function fromMarkdown(text: string): string {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const lines = part.split("\n").map((l) => l.trim());
      const heading = /^(#{1,6})\s+(.*)$/.exec(lines[0]);
      if (heading) {
        const tag = heading[1].length > 2 ? "h3" : "h2";
        const rest = lines.slice(1).join(" ");
        return `<${tag}>${inlineMarkdown(heading[2])}</${tag}>${rest && `<p>${inlineMarkdown(rest)}</p>`}`;
      }
      if (lines.length > 1 && lines.every((l) => l.startsWith("|"))) return markdownTable(lines);
      const bullets = lines.every((l) => /^[-*]\s/.test(l));
      if (bullets || lines.every((l) => /^\d+[.)]\s/.test(l))) {
        const items = lines.map((l) => `<li>${inlineMarkdown(l.replace(/^([-*]|\d+[.)])\s+/, ""))}</li>`).join("");
        return bullets ? `<ul>${items}</ul>` : `<ol>${items}</ol>`;
      }
      return `<p>${inlineMarkdown(lines.join(" "))}</p>`;
    })
    .join("");
}

/* ─── Cleaning ─── */

const isHtml = (text: string) => /<(p|h[1-6]|ul|ol|table)\b[^>]*>/i.test(text);

/** The answer as HTML, also when the model wrote Markdown. */
export const toArticleHtml = (answer: string) => (isHtml(answer) ? answer : fromMarkdown(answer));

/** Only plain article tags. With `allowedLinks`, any other link becomes ordinary text. */
export function cleanArticleHtml(answer: string, allowedLinks?: string[]): string {
  return sanitizeHtml(toArticleHtml(answer), {
    allowedTags: ["h2", "h3", "p", "ul", "ol", "li", "strong", "em", "blockquote", "a", "table", "thead", "tbody", "tr", "th", "td"],
    allowedAttributes: { a: ["href"], th: ["colspan", "rowspan"], td: ["colspan", "rowspan"] },
    allowedSchemes: ["http", "https"],
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      h4: "h3",
      h5: "h3",
      h6: "h3",
      b: "strong",
      i: "em",
      a: (_tag, attribs): sanitizeHtml.Tag =>
        attribs.href && (!allowedLinks || allowedLinks.some((link) => sameAddress(link, attribs.href)))
          ? { tagName: "a", attribs: { href: attribs.href } }
          : { tagName: "span", attribs: {} },
    },
    exclusiveFilter: (frame) => ["p", "h2", "h3", "li"].includes(frame.tag) && !frame.text.trim() && !frame.mediaChildren.length,
  })
    .replace(/>\s*\n\s*</g, "><")
    .trim();
}

const decodeText = (html: string) =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");

/** The article as plain text: one line per block, and "cell | cell" for a table row. */
export function articleText(html: string): string {
  const marked = html
    .replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi, (row) => {
      const cells = [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) => m[1].replace(/<\/?p\b[^>]*>/gi, " ").trim());
      return `\n${cells.join(" | ")}\n`;
    })
    .replace(/<br\s*\/?>|<\/?(p|h[1-6]|li|ul|ol|blockquote|table)\b[^>]*>/gi, "\n");
  return decodeText(marked)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

export const wordCount = (html: string) => articleText(html).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/* ─── Tables: swapped for a marker while the text is rewritten ─── */

const TABLE = /<table\b[\s\S]*?<\/table>/gi;

export function hideTables(html: string): { html: string; tables: string[] } {
  const tables: string[] = [];
  return { html: html.replace(TABLE, (table) => `<p>[[TABLE-${tables.push(table)}]]</p>`), tables };
}

/** Puts the tables back. One whose marker is gone goes at the end, and counts as lost. */
export function showTables(html: string, tables: string[]): { html: string; lost: number } {
  let lost = 0;
  let result = html;
  tables.forEach((table, i) => {
    const marker = `[[TABLE-${i + 1}]]`;
    const alone = `<p>${marker}</p>`;
    if (result.includes(alone)) result = result.replace(alone, () => table);
    else if (result.includes(marker)) {
      // The marker ended up inside a sentence: the table goes right after that block
      const at = result.indexOf(marker);
      const end = result.indexOf("</p>", at);
      const after = end < 0 ? result.length : end + 4;
      result = result.slice(0, at) + result.slice(at + marker.length, after) + table + result.slice(after);
    } else {
      lost++;
      result += table;
    }
  });
  return { html: result.replace(/\[\[TABLE-\d+\]\]/g, ""), lost };
}
