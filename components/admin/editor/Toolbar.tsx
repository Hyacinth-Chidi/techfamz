import type { ComponentProps, ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * The formatting tools above a text: one quiet strip, with ink for the tool that is on.
 * On a phone the strip scrolls sideways and stays under the bar of the admin (66px high).
 * It gets a line in the focus colour while the text right below it is being written.
 */
export const toolbarClass =
  "sticky top-[66px] z-20 flex items-center gap-x-3.5 gap-y-0.5 overflow-x-auto bg-bg-secondary p-2 [scrollbar-width:none] md:top-0 md:flex-wrap md:overflow-visible [&:has(+_div_.ProseMirror:focus)]:shadow-[inset_0_-3px_0_var(--focus)]";

type ToolButtonProps = ComponentProps<"button"> & {
  label: string;
  icon?: ComponentType<{ size?: number | string; className?: string }>;
  shortcut?: string;
  /** Toggle state (bold, lists…): fills the button and sets aria-pressed. */
  pressed?: boolean;
  /** Fill only, for buttons that are not toggles (e.g. a colour is applied). */
  active?: boolean;
};

export function ToolButton({ label, icon: Icon, shortcut, pressed, active, className, children, ...props }: ToolButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={shortcut ? `${label} (${shortcut})` : label}
      aria-pressed={pressed}
      className={cn(
        "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center text-text-secondary transition-colors focus-visible:outline-offset-[-3px]",
        "hover:bg-border-glass hover:text-text-primary disabled:pointer-events-none disabled:opacity-40",
        "data-[state=open]:bg-border-glass data-[state=open]:text-text-primary",
        (pressed || active) && "bg-text-primary text-bg-primary hover:bg-text-primary hover:text-bg-primary data-[state=open]:bg-text-primary data-[state=open]:text-bg-primary",
        className
      )}
      {...props}
    >
      {children ?? (Icon && <Icon size={17} aria-hidden="true" />)}
    </button>
  );
}

/** Tools that belong together. Space keeps the groups apart, and a group is never split over two lines. */
export function ToolGroup({ children }: { children: ReactNode }) {
  return <div className="flex shrink-0 items-center gap-0.5">{children}</div>;
}
