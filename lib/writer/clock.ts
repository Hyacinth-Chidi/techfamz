/** Makes the running server call the writer once an hour, so no scheduler outside the site is needed. */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** Two minutes past the hour: sessions are set in whole hours, and one should start close to its time. */
export function msUntilNextCheck(now: Date): number {
  const next = 2 * MINUTE - (now.getTime() % HOUR);
  return next > 0 ? next : next + HOUR;
}

/** Plans the next check only when the last one has ended, so two never run at once. */
export function startClock(check: () => Promise<void>): void {
  const plan = (ms: number) => void setTimeout(run, ms).unref();
  const run = async () => {
    await check().catch((error) => console.error("AI writer: the hourly check failed", error));
    plan(msUntilNextCheck(new Date()));
  };
  // The first one comes soon, to finish what a restart may have interrupted
  plan(MINUTE);
}
