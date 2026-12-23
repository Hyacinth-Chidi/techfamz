import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** An on/off button that says its state in words, not only by colour. */
export default function OnOff({ on, label, disabled, onClick }: { on: boolean; label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <Button variant="outline" size="xs" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onClick}>
      <span className={cn("h-1.5 w-1.5 rounded-full", on ? "bg-emerald-500" : "bg-text-muted")} aria-hidden="true" />
      {on ? "On" : "Off"}
    </Button>
  );
}
