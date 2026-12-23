/** Decides which writing session is due. A session is named by its local day and hour: "2026-12-23#13". */

export type SessionLabel = "Morning" | "Afternoon" | "Evening";
export type ScheduleInput = { now: Date; timeZone: string; hours: number[]; enabledAt: Date; doneSlots: string[] };

export function sessionLabel(hour: number): SessionLabel {
  return hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";
}

function localTime(at: Date, timeZone: string): { day: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(at);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: `${part("year")}-${part("month")}-${part("day")}`, hour: Number(part("hour")) };
}

/** The date where the owner is, such as "2026-12-23". */
export const localDay = (at: Date, timeZone: string) => localTime(at, timeZone).day;

function dayBefore(day: string): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

/** The newest session whose time has come, today or yesterday. Needs at least one hour. */
export function latestSlot(at: Date, timeZone: string, hours: number[]): string {
  const { day, hour } = localTime(at, timeZone);
  const passed = hours.filter((h) => h <= hour);
  return passed.length > 0 ? `${day}#${Math.max(...passed)}` : `${dayBefore(day)}#${Math.max(...hours)}`;
}

/** The session to run now, or null. An older missed session is never made up for. */
export function dueSlot({ now, timeZone, hours, enabledAt, doneSlots }: ScheduleInput): string | null {
  if (hours.length === 0) return null;
  const slot = latestSlot(now, timeZone, hours);
  if (slot === latestSlot(enabledAt, timeZone, hours)) return null;
  // The same part of the same day counts as done even when the owner has moved its hour
  const part = (s: string) => {
    const [day, hour] = s.split("#");
    return `${day} ${sessionLabel(Number(hour))}`;
  };
  return doneSlots.some((done) => part(done) === part(slot)) ? null : slot;
}

export function nextSession(now: Date, timeZone: string, hours: number[]): { hour: number; label: SessionLabel } {
  const { hour } = localTime(now, timeZone);
  const sorted = [...hours].sort((a, b) => a - b);
  const next = sorted.find((h) => h > hour) ?? sorted[0];
  return { hour: next, label: sessionLabel(next) };
}
