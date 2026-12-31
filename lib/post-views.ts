import { lastDays, VIEWS_TIME_ZONE, type DayViews } from "@/lib/daily-views";
import { prisma } from "@/lib/prisma";

/** The database keeps a day as a date without a time, which Prisma reads as midnight UTC. */
const asDate = (day: string) => new Date(`${day}T00:00:00Z`);

/** Today's date for the statistics, as the database wants it. */
export const viewsToday = () => asDate(lastDays(new Date(), VIEWS_TIME_ZONE, 1)[0]);

/** The last `count` days with the views of every post on each of them. */
export async function loadDailyViews(count: number): Promise<{ days: string[]; rows: DayViews[] }> {
  const days = lastDays(new Date(), VIEWS_TIME_ZONE, count);
  const rows = await prisma.postDay.findMany({ where: { day: { gte: asDate(days[0]) } }, select: { postId: true, day: true, views: true } });
  return { days, rows: rows.map((row) => ({ ...row, day: row.day.toISOString().slice(0, 10) })) };
}
