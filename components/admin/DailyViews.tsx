"use client";

import { useMemo, useState } from "react";
import { BarList } from "@/components/admin/BarList";
import { Panel, Segmented, adminInputClass } from "@/components/admin/AdminUI";
import BarChart from "@/components/animata/graphs/bar-chart";
import { dayChart, viewsPerPost, type DayViews } from "@/lib/daily-views";
import { cn } from "@/lib/utils";

const RANGES = [
  { value: "7", label: "7 days", labelEvery: 1 },
  { value: "14", label: "14 days", labelEvery: 2 },
  { value: "30", label: "30 days", labelEvery: 5 },
] as const;

const count = (n: number) => n.toLocaleString("en-US");

/** The views of every day, for all posts together or for one of them. */
export function DailyViews({
  days,
  rows,
  since,
  posts,
  startWith,
}: {
  /** The last 30 days, oldest first. */
  days: string[];
  rows: DayViews[];
  /** The first day that was counted, written out, or null when nothing has been counted yet. */
  since: string | null;
  posts: { id: string; title: string; slug: string }[];
  /** The post to show first. */
  startWith?: string;
}) {
  const [range, setRange] = useState<(typeof RANGES)[number]["value"]>("14");
  const [post, setPost] = useState(posts.some((p) => p.id === startWith) ? startWith! : "");
  const { labelEvery } = RANGES.find((r) => r.value === range)!;

  const view = useMemo(() => {
    const shown = days.slice(-Number(range));
    const byId = new Map(posts.map((p) => [p.id, p]));
    const chart = dayChart(rows, shown, post || undefined);
    return {
      chart,
      total: chart.reduce((sum, day) => sum + day.value, 0),
      top: viewsPerPost(rows, shown)
        .flatMap((row) => {
          const found = byId.get(row.postId);
          return found ? [{ label: found.title, value: row.views, href: `/blog/${found.slug}` }] : [];
        })
        .slice(0, 8),
    };
  }, [days, rows, posts, range, post]);

  const today = view.chart[view.chart.length - 1]?.value ?? 0;
  const yesterday = view.chart[view.chart.length - 2]?.value ?? 0;

  return (
    <section id="daily" aria-labelledby="daily-title" className="mb-14 scroll-mt-20">
      <div className="mb-6 flex flex-col gap-x-8 gap-y-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h2 id="daily-title" className="display text-[1.625rem]">
            Views per day
          </h2>
          <p className="mt-2 max-w-[65ch] text-text-muted">
            {since ? `Counted since ${since}. ` : "Nothing has been counted yet: it starts with the next reader. "}
            Older views only exist as a total for each post. A day starts at midnight in Lagos.
          </p>
        </div>
        <div className="flex w-full flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center lg:w-auto lg:shrink-0">
          <select value={post} onChange={(e) => setPost(e.target.value)} aria-label="Which post" className={cn(adminInputClass, "sm:w-64")}>
            <option value="">All posts together</option>
            {posts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          <div role="group" aria-label="Days" className="shrink-0">
            <Segmented value={range} onChange={setRange} options={RANGES.map(({ value, label }) => ({ value, label }))} />
          </div>
        </div>
      </div>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0">
          <dl className="mb-7 flex flex-wrap gap-x-10 gap-y-3">
            {[
              ["Today", today],
              ["Yesterday", yesterday],
              [`In ${range} days`, view.total],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[0.9375rem]">{label}</dt>
                <dd className="display text-[2.125rem] leading-[1.15] tabular-nums">{count(Number(value))}</dd>
              </div>
            ))}
          </dl>
          <BarChart items={view.chart} unit="views" title="Views per day" labelEvery={labelEvery} />
        </div>
        <Panel title="Read most in these days">
          <BarList rows={view.top} unit="views" emptyText="No views on these days." />
        </Panel>
      </div>
    </section>
  );
}
