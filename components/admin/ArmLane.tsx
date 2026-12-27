import { cn } from "@/lib/utils";

/*
 * Arms in a row: what is done, what happens now and what comes next.
 * Below the given width of the space around it (put it in an "@container") the arms stand under each other.
 */

export type ArmTone = "done" | "now" | "soft";

const TONES: Record<ArmTone, string> = {
  done: "bg-text-primary text-bg-primary",
  now: "bg-brand text-white",
  soft: "bg-bg-secondary text-text-secondary",
};

export type LaneLook = { grid: string; first: string; next: string };

// Whole class names, because Tailwind only finds what is written out
export const UP_TO_THREE: LaneLook = {
  grid: "grid gap-1.5 @3xl:grid-cols-3 @3xl:gap-x-0",
  first: "@3xl:pt-[18px] @3xl:pr-[70px]! @3xl:pl-5! @3xl:[--arm-h:118px]",
  next: "@3xl:arm-next @3xl:pt-[18px] @3xl:pr-[70px]! @3xl:pl-[92px]! @3xl:[--arm-h:118px]",
};
/** Four need more room, or their first line is cut off. */
export const FOUR: LaneLook = {
  grid: "grid gap-1.5 @5xl:grid-cols-4 @5xl:gap-x-0",
  first: "@5xl:pt-[18px] @5xl:pr-[70px]! @5xl:pl-5! @5xl:[--arm-h:118px]",
  next: "@5xl:arm-next @5xl:pt-[18px] @5xl:pr-[70px]! @5xl:pl-[92px]! @5xl:[--arm-h:118px]",
};

export function LaneArm({
  tone,
  look,
  first,
  title,
  aside,
  problem,
  current,
  children,
}: {
  tone: ArmTone;
  look: LaneLook;
  /** The first arm of a row has a straight left end. */
  first: boolean;
  title: string;
  aside?: string;
  problem?: boolean;
  current?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      aria-current={current ? "step" : undefined}
      className={cn(
        "arm relative min-w-0 pt-3.5 pr-[84px]! pl-[18px]! text-sm leading-snug [--arm-h:98px] has-[:focus-visible]:shadow-[inset_0_0_0_3px_var(--focus)]",
        first ? look.first : look.next,
        TONES[tone]
      )}
    >
      <p className="flex items-baseline gap-2.5 whitespace-nowrap text-inherit">
        <span className={cn("text-xl leading-tight font-extrabold [font-stretch:120%] @3xl:text-[1.4375rem]", tone === "soft" && "text-text-primary")}>{title}</span>
        {aside && <span className="tabular-nums">{aside}</span>}
      </p>
      <p className={cn("mt-1 line-clamp-2 text-inherit", problem && "font-[650] text-warn")}>{children}</p>
    </li>
  );
}
