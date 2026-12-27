/** The seven steps of an article, in words. */
import type { Step } from "./pipeline.ts";

const STEPS: { id: Step; name: string; words: string }[] = [
  { id: "collect", name: "Collect", words: "Collecting headlines" },
  { id: "pick", name: "Choose", words: "Choosing a story" },
  { id: "research", name: "Research", words: "Reading sources" },
  { id: "write", name: "Write", words: "Writing the article" },
  { id: "humanize", name: "Humanize", words: "Making it sound human" },
  { id: "check", name: "Check", words: "Checking the facts" },
  { id: "save", name: "Save", words: "Saving the draft" },
];

const at = (step: string) => Math.max(0, STEPS.findIndex((s) => s.id === step));

export const stepWords = (step: string) => STEPS[at(step)].words;
export const stepNumber = (step: string) => `step ${at(step) + 1} of ${STEPS.length}`;

/** Three steps for the row of arms: the one being done, with its neighbours. */
export function stepsAround(step: string) {
  const now = at(step);
  const first = Math.min(Math.max(now - 1, 0), STEPS.length - 3);
  return STEPS.slice(first, first + 3).map((s, i) => ({
    ...s,
    state: first + i < now ? ("done" as const) : first + i === now ? ("now" as const) : ("next" as const),
  }));
}
