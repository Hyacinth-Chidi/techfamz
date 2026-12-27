import { cn } from "@/lib/utils";

/**
 * Wizard progress. Steps already reached can be clicked to go back;
 * later steps are disabled until the current one is valid.
 */
export function Stepper({
  steps,
  current,
  maxReached,
  onSelect,
}: {
  steps: readonly { title: string; short: string }[];
  current: number;
  maxReached: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav aria-label="Claim progress">
      <ol className="flex">
        {steps.map((step, i) => {
          const done = i < current;
          const active = i === current;
          const open = i <= maxReached && !active;
          return (
            <li
              key={step.title}
              className={cn(
                "arm relative flex min-w-0 flex-1 items-center text-sm font-[650] transition-colors [--arm-h:44px]",
                i > 0 && "arm-next",
                // On a phone only the current step has room for its name
                active && "bg-brand text-white max-sm:flex-none",
                done && "bg-text-primary text-bg-primary",
                !active && !done && "bg-bg-secondary text-text-muted",
                !active && "max-sm:px-0!",
                open && "has-[:focus-visible]:shadow-[inset_0_0_0_3px_var(--focus)] has-[:hover]:underline"
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(i)}
                disabled={!open}
                aria-current={active ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${step.title}${done ? " (completed)" : ""}`}
                className={cn(
                  "whitespace-nowrap outline-none after:absolute after:inset-0 disabled:cursor-default",
                  open && "cursor-pointer",
                  !active && "max-sm:text-[0px]"
                )}
              >
                {step.short}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
