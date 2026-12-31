/** Small text rules for services and products. Pure, for the server and the browser. */

export type Pair = { name: string; text: string };

/** The owner writes one point on each line: "Fees: See who has paid." */
export function pairs(text: string): Pair[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const colon = line.search(/:(?!\/\/)/);
      return colon > 0 ? { name: line.slice(0, colon).trim(), text: line.slice(colon + 1).trim() } : { name: line, text: "" };
    });
}

const SMALL = new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "with"]);

/** "Website design and development" becomes "Website Design and Development". A word with capitals inside it stays, such as iOS. */
export function titleCase(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((word, i) => (/[A-Z]/.test(word.slice(1)) || (i > 0 && SMALL.has(word)) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

/** A name in the middle of a sentence: small first letter, unless it is a short form such as AI. */
export const inSentence = (name: string) => (/^.[A-Z]/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1));

/** The title of a service in search results. */
export const serviceTitle = (name: string) => `${titleCase(name)} in Nigeria`;

export const productHeading = ({ name, title }: { name: string; title: string }) => (title ? `${name}: ${title}` : name);
