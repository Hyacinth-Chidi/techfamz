import { isLiveSite } from "./lib/live-site";

/** Next.js calls this once, when a server starts. It does not run during a build. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Only the live site writes by itself. A server on Vercel does not stay awake for a clock.
    if (process.env.VERCEL || !isLiveSite()) return;
    const { startClock } = await import("./lib/writer/clock");
    const { tick } = await import("./lib/writer/run");
    startClock(tick);
  }
}
