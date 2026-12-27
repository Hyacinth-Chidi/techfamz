/**
 * IndexNow (https://www.indexnow.org): tells Bing, Yandex and the other participating
 * search engines that a public URL was added, changed or removed, so they recrawl it
 * without waiting for their next visit. Google does not use IndexNow; it reads the sitemap.
 *
 * The key is public by design. It must match public/<key>.txt, which proves the
 * submissions come from this site.
 */

const SITE_URL = "https://www.techfamz.com";
const HOST = "www.techfamz.com";
export const INDEXNOW_KEY = "7ce0815f36dae623ac7ec3b02c43e1d3";
const ENDPOINT = "https://api.indexnow.org/indexnow";

type PublicState = { slug: string; published: boolean } | null;

/**
 * Public paths affected when a post or job goes from `before` to `after`
 * (`null` means it doesn't exist: before a create, after a delete).
 * Drafts that were never public produce no paths.
 */
export function changedPaths(section: "/blog" | "/jobs", before: PublicState, after: PublicState): string[] {
  const paths = new Set<string>();
  if (after?.published) paths.add(`${section}/${after.slug}`);
  // The old URL disappeared (unpublished, deleted or renamed): ask engines to recrawl and drop it.
  if (before?.published && (!after?.published || before.slug !== after.slug)) {
    paths.add(`${section}/${before.slug}`);
  }
  if (paths.size > 0) paths.add(section);
  return Array.from(paths);
}

/**
 * True on the server that runs the public site. On Vercel that is the production deployment.
 * Anywhere else it is a production server whose NEXTAUTH_URL is the live address, so a test
 * address and local runs don't count.
 */
function isLiveSite(): boolean {
  const { VERCEL_ENV, NODE_ENV, NEXTAUTH_URL } = process.env;
  if (VERCEL_ENV) return VERCEL_ENV === "production";
  if (NODE_ENV !== "production" || !NEXTAUTH_URL || !URL.canParse(NEXTAUTH_URL)) return false;
  return [HOST, "techfamz.com"].includes(new URL(NEXTAUTH_URL).hostname);
}

/**
 * Submit paths such as "/blog/my-post". Only runs on the live site.
 * Never throws; failures are only logged.
 */
export async function submitToIndexNow(paths: string[]): Promise<void> {
  if (paths.length === 0 || !isLiveSite()) return;

  const urlList = Array.from(new Set(paths)).map((p) => `${SITE_URL}${p}`);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // 200 = received; 202 = received, key check still pending
    if (res.status !== 200 && res.status !== 202) {
      console.error(`IndexNow rejected ${urlList.length} URL(s): HTTP ${res.status}`);
    }
  } catch (err) {
    console.error("IndexNow submission failed:", err);
  }
}
