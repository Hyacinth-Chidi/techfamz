"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { MonthBucket } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export type YearRow = {
  label: string;
  href: string;
  /** The number that stands for the whole, such as all TID holders. */
  total: number;
  hint: string;
  months: MonthBucket[];
};

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * Four small charts on one shared line of months. Pointing at a month, or choosing it with the
 * arrow keys, shows that month's numbers in every row. Each row has its own scale.
 */
export function YearBoard({ rows }: { rows: YearRow[] }) {
  const months = rows[0].months;
  const last = months.length - 1;
  const [active, setActive] = useState(last);

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((i) => Math.min(last, Math.max(0, i + step)));
  }

  const grid = "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 md:grid-cols-[11rem_minmax(0,1fr)_5.5rem] md:gap-x-8";

  return (
    <section aria-labelledby="year" className="rounded-xl border border-border-glass bg-bg-card">
      <div className={cn(grid, "border-b border-border-glass px-4 py-3")}>
        <h2 id="year" className="text-sm font-semibold text-text-primary md:col-span-2">
          The last 12 months
        </h2>
        <p className="text-right text-xs text-text-muted" aria-live="polite">
          {active === last ? "This month" : months[active].fullLabel.replace(/^(\w{3})\w*/, "$1")}
        </p>
      </div>

      <div
        tabIndex={0}
        role="group"
        aria-label="Numbers per month. Use the left and right arrow keys to choose a month."
        onKeyDown={onKeyDown}
        onPointerLeave={() => setActive(last)}
        className="rounded-b-xl pb-4 focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        {rows.map((row) => {
          const max = Math.max(1, ...row.months.map((m) => m.value));
          return (
            <div key={row.label} className={cn(grid, "px-4 pt-6")}>
              <Link href={row.href} className="group min-w-0">
                <span className="block text-[1.75rem] font-bold leading-none tracking-[-0.03em] text-text-primary">{fmt(row.total)}</span>
                <span className="mt-1.5 block text-sm text-text-secondary transition-colors group-hover:text-accent-blue-light">{row.label}</span>
                <span className="block text-xs text-text-muted">{row.hint}</span>
              </Link>

              <div className="order-last col-span-2 mt-3 flex h-14 items-end border-b border-border-glass-hover md:order-none md:col-span-1 md:mt-0" aria-hidden="true">
                {row.months.map((month, i) => (
                  <span key={month.key} onPointerEnter={() => setActive(i)} className="flex h-full flex-1 items-end justify-center px-px">
                    <span
                      className={cn(
                        "w-full max-w-6 rounded-t-[4px] transition-colors duration-100",
                        i === active ? "bg-[#2a78d6] dark:bg-[#3987e5]" : "bg-[#2a78d6]/25 dark:bg-[#3987e5]/30"
                      )}
                      style={{ height: month.value > 0 ? `${Math.max(5, (month.value / max) * 100)}%` : 0 }}
                    />
                  </span>
                ))}
              </div>

              <p className="self-end text-right text-lg font-semibold leading-none tabular-nums text-text-primary md:pb-0.5">{fmt(row.months[active].value)}</p>
            </div>
          );
        })}

        <div className={cn(grid, "px-4 pt-2")} aria-hidden="true">
          <span className="hidden md:block" />
          <div className="col-span-2 flex md:col-span-1">
            {months.map((month, i) => (
              <span
                key={month.key}
                onPointerEnter={() => setActive(i)}
                className={cn("flex-1 text-center text-[11px]", i === active ? "font-semibold text-text-primary" : "text-text-muted", i % 2 !== last % 2 && "max-sm:invisible")}
              >
                {month.label.slice(0, 3)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <table className="sr-only">
        <caption>New per month, last 12 months</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            {rows.map((row) => (
              <th key={row.label} scope="col">
                {row.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {months.map((month, i) => (
            <tr key={month.key}>
              <th scope="row">{month.fullLabel}</th>
              {rows.map((row) => (
                <td key={row.label}>{fmt(row.months[i].value)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
