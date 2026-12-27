import { fetchRobots, hostOf } from "./check-source.ts";
import { extractArticle } from "./extract.ts";
import { mayUse, readRobots } from "./robots.ts";
import { fetchPublic } from "./safe-fetch.ts";
import type { Page } from "./types.ts";

/** Reads pages that the site allows. The owner's own sites were checked when they were added. */
export function createPageReader(ownSites: string[]): (url: string) => Promise<Page | null> {
  const rules = new Map<string, string | null>();

  async function allowed(address: string): Promise<boolean> {
    const { origin, hostname, pathname, search } = new URL(address);
    if (!rules.has(origin)) rules.set(origin, await fetchRobots(origin));
    const txt = rules.get(origin);
    // A site whose rules cannot be read right now is left alone
    if (typeof txt !== "string") return false;
    const host = hostOf(hostname);
    return mayUse(readRobots(txt, pathname + search), ownSites.some((site) => host === site || host.endsWith(`.${site}`)));
  }

  return async (address): Promise<Page | null> => {
    try {
      if (!(await allowed(address))) return null;
      const page = await fetchPublic(address);
      if (page.status !== 200) return null;
      // The page may have moved to another site, with its own rules
      if (new URL(page.url).origin !== new URL(address).origin && !(await allowed(page.url))) return null;
      return { url: page.url, site: hostOf(page.url), ...extractArticle(page.body) };
    } catch {
      return null;
    }
  };
}
