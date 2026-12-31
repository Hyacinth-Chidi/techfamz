import { artOf } from "@/lib/catalog/art";
import { cn } from "@/lib/utils";

/** The illustration of a service. It is drawn in our own code, so it can go into the page as it is. */
export function ServiceArt({ art, className }: { art: string; className?: string }) {
  return <span aria-hidden="true" className={cn("ill", className)} dangerouslySetInnerHTML={{ __html: artOf(art).svg }} />;
}
