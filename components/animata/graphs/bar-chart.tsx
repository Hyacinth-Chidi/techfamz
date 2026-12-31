"use client";

// Adapted from Animata Bar Chart (MIT): https://animata.design/docs/graphs/bar-chart
// Changes for real data and accessibility: takes values instead of percentages; square columns in
// one blue on a thin baseline, with their values above them; every column has a hover/keyboard
// tooltip; an sr-only table carries all values. Without the grow-in animation.

import { useState } from "react";

import { cn } from "@/lib/utils";

export interface BarChartItem {
  /** Short axis label, e.g. "Mar" */
  label: string;
  /** Long label for the tooltip and table, e.g. "March 2026" */
  fullLabel?: string;
  value: number;
}

interface BarChartProps {
  items: BarChartItem[];
  /** What a value counts, e.g. "registrations" (used in tooltips and the table) */
  unit: string;
  /** Chart title, used as the table caption */
  title: string;
  /** Plot height in px (labels are added below) */
  height?: number;
  /** Writes every so many labels in full, also on a phone. For days, where one letter says nothing. */
  labelEvery?: number;
  className?: string;
}

const fmt = (n: number) => n.toLocaleString("en-US");
/** With more columns than this, only the highest one shows its value and some months stay unnamed. */
const ROOM_FOR_LABELS = 12;

export default function BarChart({ items, unit, title, height = 200, labelEvery: everySo, className }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null);

  const max = Math.max(1, ...items.map((i) => i.value));
  const peakIndex = items.reduce((best, item, i) => (item.value > items[best].value ? i : best), 0);
  // Room above the tallest column for its value
  const plotHeight = height - 26;
  const crowded = items.length > ROOM_FOR_LABELS;
  const labelEvery = everySo ?? Math.ceil(items.length / ROOM_FOR_LABELS);
  const gap = crowded ? "gap-[2px]" : "gap-1.5 sm:gap-2.5";

  return (
    <figure className={cn("@container w-full", className)}>
      <div className={cn("relative flex items-end border-b border-text-muted", gap)} style={{ height }}>
        {items.map((item, i) => {
          const name = item.fullLabel ?? item.label;
          return (
            <div
              key={`${item.label}-${i}`}
              tabIndex={0}
              role="img"
              aria-label={`${name}: ${fmt(item.value)} ${unit}`}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive((current) => (current === i ? null : current))}
              onFocus={() => setActive(i)}
              onBlur={() => setActive((current) => (current === i ? null : current))}
              className="relative flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              {item.value > 0 && (!crowded || i === peakIndex) && (
                <span className="mb-1 text-sm leading-none font-bold text-text-primary tabular-nums">{fmt(item.value)}</span>
              )}
              <div
                className={cn("w-full max-w-16 bg-chart transition-opacity", active !== null && active !== i && "opacity-45")}
                style={{ height: item.value > 0 ? Math.max((item.value / max) * plotHeight, 2) : 0 }}
              />
              {active === i && (
                <div
                  role="presentation"
                  className={cn(
                    "pointer-events-none absolute top-0 z-20 -translate-y-[calc(100%+6px)] bg-text-primary px-3 py-2 text-sm whitespace-nowrap text-bg-primary",
                    // The outer columns keep it inside the page
                    i < items.length / 3 ? "left-0" : i >= (items.length * 2) / 3 ? "right-0" : "left-1/2 -translate-x-1/2"
                  )}
                >
                  <span className="font-bold tabular-nums">{fmt(item.value)}</span> {unit}
                  <span className="block">{name}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={cn("mt-2 flex", gap)} aria-hidden="true">
        {items.map((item, i) => (
          <span key={`${item.label}-axis-${i}`} className="min-w-0 flex-1 text-center text-sm whitespace-nowrap text-text-muted">
            {/* Counted from the right, so today always has its label */}
            {everySo && (items.length - 1 - i) % labelEvery === 0 && <span className="flex justify-center max-sm:text-[0.8125rem] last:justify-end">{item.label}</span>}
            {!everySo && i % labelEvery === 0 && (
              <>
                {item.label.slice(0, 1)}
                {/* Next to each other, whole month names need a wide chart */}
                <span className={items.length > 6 ? "hidden @md:inline" : undefined}>{item.label.slice(1)}</span>
              </>
            )}
          </span>
        ))}
      </div>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            <th scope="col">{unit}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={`${item.label}-row-${i}`}>
              <th scope="row">{item.fullLabel ?? item.label}</th>
              <td>{fmt(item.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
