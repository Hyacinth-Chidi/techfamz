import Link from "next/link";
import { Search, X } from "lucide-react";
import { pageNumbers, type Page } from "@/lib/paging";
import { cn } from "@/lib/utils";

/*
 * Shared presentational pieces for the admin dashboard.
 * Server-safe (no hooks), so they can be used from server and client components.
 * Nothing sits in a box here: headings, lines and space keep things apart.
 */

const control =
  "w-full border-[1.5px] border-border-glass-hover bg-bg-card px-3.5 text-base text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus-visible:border-brand focus-visible:outline-offset-0 aria-invalid:border-danger disabled:opacity-60";

/** Standard form control styling for admin inputs, selects and textareas. */
export const adminInputClass = `${control} h-11`;

export const adminTextareaClass = `${control} min-h-[96px] py-2.5`;

export const adminLabelClass = "mb-2 block font-[650] text-text-primary";

/** Table cell classes, so every admin table looks the same. */
export const adminTable = {
  // "relative" keeps hidden labels inside: without it they make the whole page wider than a phone
  wrapper: "relative overflow-x-auto",
  table: "w-full border-collapse text-left",
  th: "pr-4 pb-2.5 text-sm font-semibold whitespace-nowrap text-text-muted last:pr-0",
  tr: "border-t border-border-glass transition-colors last:border-b hover:bg-bg-secondary",
  td: "py-3.5 pr-4 align-middle last:pr-0",
};

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="display text-[clamp(1.6875rem,3.1vw,2.5625rem)] break-words">{title}</h1>
        {description && <p className="mt-2.5 max-w-[65ch] text-text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  href?: string;
}) {
  const body = (
    <>
      <div className="display text-[2.125rem] leading-[1.15] tabular-nums">{value}</div>
      <div className={cn("text-[0.9375rem]", href && "title-link")}>{label}</div>
      {hint && <div className="text-sm text-text-muted">{hint}</div>}
    </>
  );
  const className = "block border-t-[3px] border-text-primary pt-3";
  return href ? (
    <Link href={href} className={cn(className, "group")}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  description?: string;
  action?: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("min-w-0", className)}>
      {(title || action) && (
        <div className="mb-3.5 flex items-baseline justify-between gap-5">
          <div className="min-w-0">
            {title && <h2 className="text-xl font-mid">{title}</h2>}
            {description && <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-text-muted">{description}</p>}
          </div>
          {action && (
            <Link href={action.href} className="shrink-0 text-[0.9375rem] font-[650] text-accent-blue-light hover:underline hover:underline-offset-4">
              {action.label}
            </Link>
          )}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

/** A blue tag means "this needs you". What is fine is plain text, and problems are coloured words. */
const statusStyles = {
  published: { look: "", label: "Published" },
  draft: { look: "tag bg-brand text-white", label: "Draft" },
  visible: { look: "", label: "Visible" },
  hidden: { look: "tag bg-brand text-white", label: "Hidden" },
  ok: { look: "", label: "OK" },
  warning: { look: "font-[650] text-warn", label: "Warning" },
  error: { look: "font-[650] text-danger", label: "Error" },
} as const;

export function StatusBadge({ status, label }: { status: keyof typeof statusStyles; label?: string }) {
  const style = statusStyles[status];
  return <span className={cn("text-[0.9375rem] whitespace-nowrap", style.look)}>{label ?? style.label}</span>;
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="cut bg-bg-secondary px-6 pt-7 pb-9 [--c:52px] sm:px-8 sm:pr-24 sm:[--c:64px]">
      <p className="text-lg font-[750] text-text-primary">{title}</p>
      {description && <p className="mt-1.5 max-w-[60ch]">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Holds the search field, the choices and the underlined filters above a list. */
export function FilterBar({ children }: { children: React.ReactNode }) {
  return <div className="mb-7 flex flex-col items-start gap-x-6 gap-y-4 md:flex-row md:flex-wrap md:items-center">{children}</div>;
}

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="relative w-full md:w-[360px]">
      <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-text-muted" aria-hidden="true" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className={cn(adminInputClass, "pl-10", value && "pr-11")}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          title="Clear search"
          className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 cursor-pointer place-items-center text-text-muted transition-colors hover:text-text-primary focus-visible:outline-offset-0"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

/** The line under a list, such as "Showing 3 of 30 posts". */
export function ListCount({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-sm text-text-muted">{children}</p>;
}

/** Under a list that is split into pages: what is shown, and the way to the other pages. */
export function Pager({ page, unit, onChange }: { page: Page<unknown>; /** What the list holds, such as "posts". */ unit: string; onChange: (page: number) => void }) {
  const step = "h-11 cursor-pointer px-1 font-[650] text-accent-blue-light underline-offset-4 hover:underline disabled:cursor-default disabled:text-text-muted disabled:no-underline disabled:opacity-60";
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
      <p className="text-sm text-text-muted" role="status">
        {page.pages === 1 ? `${page.total} ${unit}` : `${page.from} to ${page.to} of ${page.total} ${unit}`}
      </p>
      {page.pages > 1 && (
        <nav aria-label="Pages" className="flex flex-wrap items-center gap-x-3 sm:gap-x-4">
          <button type="button" className={step} disabled={page.page === 1} onClick={() => onChange(page.page - 1)}>
            Previous
          </button>
          <ol className="flex items-center">
            {pageNumbers(page.page, page.pages).map((n, i) => (
              <li key={n === "gap" ? `gap-${i}` : n}>
                {n === "gap" ? (
                  <span className="grid h-11 w-6 place-items-center text-text-muted" aria-hidden="true">
                    …
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onChange(n)}
                    aria-label={`Page ${n}`}
                    aria-current={n === page.page ? "page" : undefined}
                    className="tab h-11 min-w-9 cursor-pointer px-1.5 text-center tabular-nums sm:min-w-10"
                  >
                    {n}
                  </button>
                )}
              </li>
            ))}
          </ol>
          <button type="button" className={step} disabled={page.page === page.pages} onClick={() => onChange(page.page + 1)}>
            Next
          </button>
        </nav>
      )}
    </div>
  );
}

/** Why a form could not be saved. */
export function FormError({ children, onDismiss, className }: { children: React.ReactNode; onDismiss?: () => void; className?: string }) {
  return (
    <div role="alert" className={cn("flex items-start gap-3 border-[1.5px] border-danger px-3.5 py-2.5 text-danger", className)}>
      <div className="min-w-0 flex-1">{children}</div>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Dismiss message" title="Dismiss" className="-my-0.5 -mr-1.5 grid size-8 shrink-0 cursor-pointer place-items-center transition-colors hover:text-text-primary focus-visible:outline-offset-0">
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** What a field needs, or what is wrong with it. */
export function FieldNote({ id, tone, children, className }: { id?: string; tone?: "warn" | "danger"; children: React.ReactNode; className?: string }) {
  return (
    <div id={id} className={cn("mt-1.5 text-sm", tone === "warn" ? "text-warn" : tone === "danger" ? "text-danger" : "text-text-muted", className)}>
      {children}
    </div>
  );
}

/** Underlined choices for small sets of filters (e.g. All / Published / Drafts). */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="flex flex-wrap gap-x-[22px] gap-y-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className="tab cursor-pointer"
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
