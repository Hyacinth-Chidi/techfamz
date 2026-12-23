/** Checks what the owner types on the AI Writer page. */
import { sessionLabel } from "./schedule.ts";

const SITE = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;

/** What is wrong with a schedule, in words for the owner, or null. */
export function scheduleProblem(o: { hours: number[]; timeZone: string; maxWaiting: number }): string | null {
  if (o.hours.length === 0) return "Keep at least one session. To stop the writer, switch it off at the top of the page.";
  if (o.hours.some((h) => !Number.isInteger(h) || h < 0 || h > 23)) return "A session starts on a whole hour from 0 to 23.";
  const labels = o.hours.map(sessionLabel);
  const twice = labels.find((label, i) => labels.indexOf(label) !== i);
  if (twice) return `There are two ${twice} sessions. Each part of the day can have one, so that a changed time never writes twice.`;
  try {
    if (!o.timeZone) throw new Error();
    new Intl.DateTimeFormat("en", { timeZone: o.timeZone });
  } catch {
    return "Choose a time zone from the list.";
  }
  if (!Number.isInteger(o.maxWaiting) || o.maxWaiting < 1 || o.maxWaiting > 50) return "The number of waiting drafts must be from 1 to 50.";
  return null;
}

/** Website names from a pasted list, without "https://", "www." or a path. */
export function readSites(text: string): { sites: string[]; wrong: string[] } {
  const sites = new Set<string>();
  const wrong: string[] = [];
  for (const line of text.split(/[\n,;]+/).map((l) => l.trim()).filter(Boolean)) {
    const site = line.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[/?#].*$/, "");
    if (SITE.test(site)) sites.add(site);
    else wrong.push(line);
  }
  return { sites: [...sites], wrong };
}

/** The full address of a feed, or null when it is not a web address. */
export function feedAddress(text: string): string | null {
  const typed = text.trim();
  const address = /^[a-z][a-z0-9+.-]*:/i.test(typed) ? typed : `https://${typed}`;
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || !SITE.test(url.hostname)) return null;
  return url.href;
}
