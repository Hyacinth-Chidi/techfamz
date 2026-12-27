/** Small texts shared by the AI Writer tabs. */

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** 13 becomes "1:00 pm". */
export { clock as formatHour } from "@/lib/dashboard";

export const formatCost = (usd: number) => (usd > 0 && usd < 0.01 ? "under $0.01" : `$${usd.toFixed(2)}`);

export function newsAge(hours: number): string {
  if (hours < 1) return "news is under an hour old";
  return `news is ${hours < 48 ? plural(hours, "hour") : plural(Math.round(hours / 24), "day")} old`;
}

export { stepNumber, stepWords, stepsAround } from "@/lib/writer/steps";
