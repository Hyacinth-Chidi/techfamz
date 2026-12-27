import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  name: string;
  /** The holder's own page uses "h1". */
  nameAs?: "p" | "h1";
  number: string;
  facts: { label: string; value: string }[];
  /** Upper right corner: the QR code, or a note about it. */
  corner: React.ReactNode;
  /** Small line under the mark. */
  label?: string;
  children?: React.ReactNode;
  className?: string;
};

/**
 * The black TID card. The real card, the example and the preview while claiming all use it.
 * The PNG download draws this card again from its text and pictures (see lib/tid/card-image.ts), so text here
 * has no letter spacing and only the widths 100% and 125%.
 */
export function CardFace({ id, name, nameAs: Name = "p", number, facts, corner, label, children, className }: Props) {
  return (
    <div id={id} className={cn("band-black cut grid w-full content-start gap-6 p-6 [--c:64px] sm:p-8 sm:[--c:92px]", className)}>
      <div className="flex items-start justify-between gap-5">
        <div>
          <LogoMark className="w-[86px]" />
          {label && <p className="mt-3.5 text-sm text-text-secondary">{label}</p>}
        </div>
        {corner}
      </div>

      <div className="min-w-0">
        <Name className="text-[clamp(1.3125rem,6.6vw,1.625rem)] leading-[1.12] font-extrabold tracking-normal text-balance break-words text-white [font-stretch:125%] sm:text-[2.125rem]">
          {name}
        </Name>
        <p className="mt-1.5 text-[1.1875rem] leading-snug font-[650] text-accent-blue-light">{number}</p>
      </div>

      <dl className="flex flex-wrap gap-x-8 gap-y-3 pr-12">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm leading-snug text-text-muted">{fact.label}</dt>
            <dd className="leading-snug font-[650] text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {children}
    </div>
  );
}
