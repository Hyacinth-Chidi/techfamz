import { cn } from "@/lib/utils";

/** A switch that says its state in words, not only by colour. */
export default function OnOff({
  on,
  label,
  showLabel,
  disabled,
  onClick,
}: {
  on: boolean;
  label: string;
  /** Writes the label before the state, where nothing beside the switch says what it is for. */
  showLabel?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="group inline-flex h-10 shrink-0 cursor-pointer items-center gap-2.5 text-[0.9375rem] font-[650] text-text-primary disabled:pointer-events-none disabled:opacity-50"
    >
      <span className={cn("flex h-[22px] w-10 items-center p-[3px] transition-colors", on ? "justify-end bg-text-primary" : "bg-border-glass-hover group-hover:bg-text-muted")} aria-hidden="true">
        <span className="size-4 bg-bg-primary" />
      </span>
      {/* The same width for both words, so the row does not move */}
      <span className="min-w-6 text-left">{showLabel ? `${label} ${on ? "on" : "off"}` : on ? "On" : "Off"}</span>
    </button>
  );
}
