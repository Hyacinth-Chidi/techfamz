import Image from "next/image";
import { cn } from "@/lib/utils";

/** The logo of a product, or its first letter until there is one. */
export function ProductIcon({ name, icon, className }: { name: string; icon: string; className?: string }) {
  const box = cn("relative block size-[60px] shrink-0 overflow-hidden rounded-[14px]", className);
  if (!icon) {
    return (
      <span aria-hidden="true" className={cn(box, "display grid! place-items-center bg-text-primary text-[1.625rem] text-bg-primary")}>
        {Array.from(name)[0]?.toUpperCase() ?? "?"}
      </span>
    );
  }
  return (
    <span className={cn(box, "border border-border-glass-hover/50")}>
      <Image src={icon} alt="" fill sizes="72px" className="object-cover" />
    </span>
  );
}
