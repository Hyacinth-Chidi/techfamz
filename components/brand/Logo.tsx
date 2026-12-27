import { MARK_ARM, MARK_T, MARK_TAIL, MARK_VIEWBOX, WORD_FAMZ, WORD_TECH, WORD_VIEWBOX } from "@/lib/brand/logo";
import { cn } from "@/lib/utils";

/*
 * The logo as inline SVG. The T and "Tech" take the text colour of the place they stand in, so the
 * logo is black on white and white on black by itself. The pictures are hidden from screen readers:
 * the link or heading around them carries the name.
 */

type Props = { className?: string; /** Everything in the text colour, for blue areas and watermarks. */ plain?: boolean };

export function LogoMark({ className, plain }: Props) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={cn("h-auto w-10 shrink-0 text-text-primary", className)} aria-hidden="true" focusable="false">
      <path d={MARK_T} fill="currentColor" />
      <path d={`${MARK_ARM}${MARK_TAIL}`} className={plain ? "fill-current" : "fill-brand"} />
    </svg>
  );
}

export function Wordmark({ className, plain }: Props) {
  return (
    <svg viewBox={WORD_VIEWBOX} className={cn("h-auto w-30 shrink-0 text-text-primary", className)} aria-hidden="true" focusable="false">
      <path d={WORD_TECH} fill="currentColor" fillRule="evenodd" />
      <path d={WORD_FAMZ} className={plain ? "fill-current" : "fill-brand dark:fill-chart [.band-black_&]:fill-chart"} fillRule="evenodd" />
    </svg>
  );
}

/** The mark and the lettering next to each other. */
export function Logo({ className, plain }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-[11px]", className)}>
      <LogoMark plain={plain} />
      <Wordmark plain={plain} />
      <span className="sr-only">Techfamz</span>
    </span>
  );
}
