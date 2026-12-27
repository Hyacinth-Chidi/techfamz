const HOSTS = ["www.techfamz.com", "techfamz.com"];

/**
 * True on the server that runs the public site. On Vercel that is the production deployment.
 * Anywhere else it is a production server whose NEXTAUTH_URL is the live address, so a test
 * address and local runs don't count.
 */
export function isLiveSite(): boolean {
  const { VERCEL_ENV, NODE_ENV, NEXTAUTH_URL } = process.env;
  if (VERCEL_ENV) return VERCEL_ENV === "production";
  if (NODE_ENV !== "production" || !NEXTAUTH_URL || !URL.canParse(NEXTAUTH_URL)) return false;
  return HOSTS.includes(new URL(NEXTAUTH_URL).hostname);
}
