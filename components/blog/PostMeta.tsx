import { format } from "date-fns";
import { cn } from "@/lib/utils";

/** The category in blue and the date of an article. */
export function PostMeta({ category, date, className }: { category: string | null; date: Date; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-x-2.5 text-sm leading-normal text-text-muted", className)}>
      {category && <span className="font-[650] text-accent-blue-light">{category}</span>}{" "}
      <time dateTime={date.toISOString()}>{format(date, "MMM d, yyyy")}</time>
    </p>
  );
}
