/** Small texts shared by the AI Writer tabs. */

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** 13 becomes "1:00 pm". */
export const formatHour = (hour: number) => `${hour % 12 || 12}:00 ${hour < 12 ? "am" : "pm"}`;

export const formatCost = (usd: number) => (usd > 0 && usd < 0.01 ? "under $0.01" : `$${usd.toFixed(2)}`);

export function newsAge(hours: number): string {
  if (hours < 1) return "news is under an hour old";
  return `news is ${hours < 48 ? plural(hours, "hour") : plural(Math.round(hours / 24), "day")} old`;
}

const STEPS = ["collect", "pick", "research", "write", "humanize", "check", "save"];
const STEP_WORDS: Record<string, string> = {
  collect: "Collecting headlines",
  pick: "Choosing a story",
  research: "Reading sources",
  write: "Writing the article",
  humanize: "Making it sound human",
  check: "Checking the facts",
  save: "Saving the draft",
};

export const stepWords = (step: string) => STEP_WORDS[step] ?? step;
export const stepNumber = (step: string) => `Step ${STEPS.indexOf(step) + 1} of ${STEPS.length}`;
