"use client";

import { useMemo, useState } from "react";
import BarChart from "@/components/animata/graphs/bar-chart";
import DonutChart from "@/components/animata/graphs/donut-chart";
import { Panel, Segmented, StatCard } from "@/components/admin/AdminUI";
import { BarList } from "@/components/admin/BarList";
import {
  countByMonth,
  percent,
  startOfMonthUTC,
  sumBy,
  topWithOther,
} from "@/lib/analytics";

export type AnalyticsData = {
  enquiries: { createdAt: string; status: string }[];
  posts: {
    title: string;
    slug: string;
    category: string | null;
    views: number;
    published: boolean;
    createdAt: string;
    comments: number;
  }[];
  comments: { createdAt: string; isHidden: boolean }[];
  jobs: { createdAt: string; published: boolean }[];
};

const RANGES = [
  { value: "6", label: "Last 6 months", months: 6 },
  { value: "12", label: "Last 12 months", months: 12 },
  { value: "all", label: "All time", months: null },
] as const;
type Range = (typeof RANGES)[number];

const count = (n: number) => n.toLocaleString("en-US");

function ChartPanel({
  title,
  description,
  total,
  emptyText,
  children,
}: {
  title: string;
  description: string;
  total: number;
  emptyText: string;
  children: React.ReactNode;
}) {
  return (
    <Panel title={title} description={description}>
      {total === 0 ? (
        <p className="bg-bg-secondary px-6 py-7">{emptyText}</p>
      ) : (
        children
      )}
    </Panel>
  );
}

function Meter({ label, part, whole, unitLabel }: { label: string; part: number; whole: number; unitLabel: string }) {
  const pct = percent(part, whole);
  return (
    <div className="flex items-center gap-4">
      <DonutChart size={72} progress={pct} label={`${label}: ${part} of ${whole} ${unitLabel} (${pct}%)`}>
        <span className="text-sm font-bold text-text-primary tabular-nums">{pct}%</span>
      </DonutChart>
      <div className="min-w-0">
        <div className="font-[650] text-text-primary">{label}</div>
        <div className="text-sm text-text-muted">
          {count(part)} of {count(whole)} {unitLabel}
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsClient({ data, now: nowIso }: { data: AnalyticsData; now: string }) {
  const [period, setPeriod] = useState<Range["value"]>("12");
  const range = RANGES.find((r) => r.value === period) ?? RANGES[1];
  const now = useMemo(() => new Date(nowIso), [nowIso]);

  const view = useMemo(() => {
    const allDates = [
      ...data.enquiries.map((e) => e.createdAt),
      ...data.posts.map((p) => p.createdAt),
      ...data.comments.map((c) => c.createdAt),
    ].map((iso) => new Date(iso));
    const firstRecord = allDates.length ? new Date(Math.min(...allDates.map((d) => d.getTime()))) : now;
    const start = range.months ? startOfMonthUTC(now, range.months - 1) : startOfMonthUTC(firstRecord);
    const inRange = (iso: string) => new Date(iso) >= start;

    const enquiries = data.enquiries.filter((e) => inRange(e.createdAt));
    const posts = data.posts.filter((p) => inRange(p.createdAt));
    const published = posts.filter((p) => p.published);
    const comments = data.comments.filter((c) => inRange(c.createdAt));
    const jobs = data.jobs.filter((j) => inRange(j.createdAt));

    return {
      enquiries,
      posts,
      published,
      comments,
      jobs,
      views: published.reduce((sum, p) => sum + p.views, 0),
      enquiriesByMonth: countByMonth(enquiries.map((e) => new Date(e.createdAt)), start, now),
      postsByMonth: countByMonth(published.map((p) => new Date(p.createdAt)), start, now),
      commentsByMonth: countByMonth(comments.map((c) => new Date(c.createdAt)), start, now),
      topPosts: [...published]
        .sort((a, b) => b.views - a.views)
        .slice(0, 8)
        .map((p) => ({ label: p.title, value: p.views, href: `/blog/${p.slug}` })),
      viewsByCategory: topWithOther(
        sumBy(published, (p) => p.category?.trim() || "Uncategorized", (p) => p.views),
        6
      ),
    };
  }, [data, now, range.months]);

  return (
    <>
      <h2 className="display mb-3 text-[1.625rem]">Month by month</h2>
      {/* Period filter: scopes everything below it */}
      <div role="group" aria-label="Time period">
        <Segmented value={period} onChange={setPeriod} options={RANGES.map(({ value, label }) => ({ value, label }))} />
      </div>

      {/* Key numbers */}
      <div className="mt-7 mb-11 grid grid-cols-2 gap-x-7 gap-y-6 sm:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Enquiries"
          value={count(view.enquiries.length)}
          hint={`${view.enquiries.filter((e) => e.status === "new").length} not answered yet`}
        />
        <StatCard
          label="Posts published"
          value={count(view.published.length)}
          hint={`${(view.posts.length - view.published.length).toLocaleString("en-US")} drafts started`}
        />
        <StatCard
          label="Views on those posts"
          value={count(view.views)}
          hint="Lifetime views per post"
        />
        <StatCard
          label="Comments"
          value={count(view.comments.length)}
          hint={`${view.comments.filter((c) => c.isHidden).length} hidden`}
        />
        <StatCard
          label="Jobs posted"
          value={count(view.jobs.length)}
          hint={`${view.jobs.filter((j) => j.published).length} published`}
        />
      </div>

      <div className="grid gap-x-12 gap-y-11 lg:grid-cols-2">
        <ChartPanel
          title="Enquiries"
          description="What clients sent with the form, per month"
          total={view.enquiries.length}
          emptyText="No enquiries in this period."
        >
          <BarChart items={view.enquiriesByMonth} unit="enquiries" title="Enquiries per month" />
        </ChartPanel>

        <ChartPanel
          title="Posts published"
          description="Published blog posts per month, by publish date"
          total={view.published.length}
          emptyText="No posts published in this period."
        >
          <BarChart items={view.postsByMonth} unit="posts" title="Posts published per month" />
        </ChartPanel>

        <Panel title="Most-read posts" description="Lifetime views of posts published in this period">
          <BarList rows={view.topPosts} unit="views" emptyText="No published posts in this period." />
        </Panel>

        <Panel title="Views by category" description="Lifetime views, grouped by post category">
          <BarList rows={view.viewsByCategory} unit="views" emptyText="No published posts in this period." />
        </Panel>

        <ChartPanel
          title="Comments"
          description="Comments posted per month"
          total={view.comments.length}
          emptyText="No comments in this period."
        >
          <BarChart items={view.commentsByMonth} unit="comments" title="Comments per month" />
        </ChartPanel>

        <Panel title="Health" description="Shares within this period">
          <div className="flex flex-col gap-5">
            <Meter label="Posts published" part={view.published.length} whole={view.posts.length} unitLabel="posts created" />
            <Meter
              label="Enquiries answered"
              part={view.enquiries.filter((e) => e.status !== "new").length}
              whole={view.enquiries.length}
              unitLabel="enquiries"
            />
            <Meter
              label="Comments visible"
              part={view.comments.filter((c) => !c.isHidden).length}
              whole={view.comments.length}
              unitLabel="comments"
            />
          </div>
        </Panel>
      </div>

      <p className="mt-11 max-w-[75ch] text-sm text-text-muted">
        In this part, views are the total of each post, grouped by the month in which the post was published.
      </p>
    </>
  );
}
