/** The views of every day. Pure, so the server and the browser can both use it. */
import { localDay } from "./writer/schedule.ts";

/** Where a day of the statistics starts and ends. */
export const VIEWS_TIME_ZONE = "Africa/Lagos";

/** The views of one post on one day. `day` is "2026-12-31". */
export type DayViews = { postId: string; day: string; views: number };

const DAY = 86_400_000;
const noon = (day: string) => new Date(`${day}T12:00:00Z`);
const name = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options });
const short = name({ day: "numeric", month: "short" });
const weekday = name({ weekday: "long" });
const date = name({ day: "numeric", month: "long" });

/** The last `count` days up to today, oldest first. */
export function lastDays(now: Date, timeZone: string, count: number): string[] {
  const today = noon(localDay(now, timeZone)).getTime();
  return Array.from({ length: count }, (_, i) => new Date(today - (count - 1 - i) * DAY).toISOString().slice(0, 10));
}

/** One column for each day, all posts together. */
export function dayChart(rows: DayViews[], days: string[]) {
  const sums = new Map(days.map((day) => [day, 0]));
  for (const row of rows) {
    const sum = sums.get(row.day);
    if (sum !== undefined) sums.set(row.day, sum + row.views);
  }
  return days.map((day) => ({ label: short.format(noon(day)), fullLabel: `${weekday.format(noon(day))} ${date.format(noon(day))}`, value: sums.get(day) ?? 0 }));
}
