"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Ban, CalendarClock, CheckCircle2, CircleAlert, CircleDashed, Clock3, FileText, LoaderCircle, Plus, Trash2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clock, headline, hourOfDay, todaysSessions, writerLine, type DaySession, type SessionState, type TodayRun, type WriterFacts } from "@/lib/dashboard";
import { cn } from "@/lib/utils";
import styles from "./DayBand.module.css";

/* ─── The line of the day: lowest at midnight, highest at noon ─── */

const WIDTH = 240;
const heightAt = (hour: number) => 50 + 36 * Math.cos((hour / 12) * Math.PI);
const line = (from: number, to: number) =>
  Array.from({ length: (to - from) * 4 + 1 }, (_, i) => from + i / 4)
    .map((h, i) => `${i === 0 ? "M" : "L"}${h * 10} ${heightAt(h).toFixed(2)}`)
    .join(" ");
const DAY = line(0, 24);
const DAYLIGHT = `${line(6, 18)} Z`;
const leftAt = (hour: number) => `${(hour / 24) * 100}%`;

/** The bulb of the Techfamz logo, with its rays. It stands where the day is now. */
function Bulb() {
  const rays = [-90, -60, -30, 0, 30, 60, 90];
  return (
    <svg viewBox="0 0 56 56" className="size-14 overflow-visible drop-shadow-[0_0_14px_rgba(240,180,41,0.55)]" aria-hidden="true">
      <g className="stroke-[#d9a01f] dark:stroke-[#f3e9d2]" strokeWidth="2.4" strokeLinecap="round">
        {rays.map((angle) => (
          <line key={angle} x1="28" y1="9.5" x2="28" y2="5" transform={`rotate(${angle} 28 25)`} />
        ))}
      </g>
      <path d="M28 14.5a10.5 10.5 0 0 0-6.3 18.9c1.3 1 2 2.1 2 3.6h8.6c0-1.5.7-2.6 2-3.6A10.5 10.5 0 0 0 28 14.5Z" className="fill-cta-yellow" />
      <path d="M25.6 36.6v-6.2l-2-3 2.3 1.2 2.1-1.8 2.1 1.8 2.3-1.2-2 3v6.2" fill="none" className="stroke-brand-navy/70" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
      <g className="fill-accent-blue">
        <rect x="23.4" y="38" width="9.2" height="2.4" rx="1.2" />
        <rect x="24.6" y="41.2" width="6.8" height="2.2" rx="1.1" />
      </g>
    </svg>
  );
}

/* ─── What each session looks like ─── */

const LOOKS: Record<SessionState, { icon: LucideIcon; words: string; color: string; dot: string }> = {
  draft: { icon: FileText, words: "Draft, waiting for you", color: "text-accent-blue-light", dot: "bg-accent-blue-light border-accent-blue-light" },
  published: { icon: CheckCircle2, words: "Published", color: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500 border-emerald-500" },
  deleted: { icon: Trash2, words: "You deleted this one", color: "text-text-muted", dot: "bg-text-muted border-text-muted" },
  skipped: { icon: Ban, words: "Skipped", color: "text-text-muted", dot: "bg-text-muted border-text-muted" },
  failed: { icon: CircleAlert, words: "Failed", color: "text-red-600 dark:text-red-400", dot: "bg-red-500 border-red-500" },
  working: { icon: LoaderCircle, words: "Being written now", color: "text-accent-blue-light", dot: "bg-accent-blue-light border-accent-blue-light" },
  waiting: { icon: Clock3, words: "Waiting", color: "text-amber-600 dark:text-amber-400", dot: "bg-amber-500 border-amber-500" },
  due: { icon: Clock3, words: "Starts within the hour", color: "text-text-secondary", dot: "bg-bg-brand border-accent-blue-light" },
  missed: { icon: CircleDashed, words: "Did not run", color: "text-text-muted", dot: "bg-bg-brand border-text-muted" },
  upcoming: { icon: CalendarClock, words: "Still to come", color: "text-text-muted", dot: "bg-bg-brand border-accent-blue-light/60" },
};

/** One session in a line. The titles stand in the list of drafts below the band. */
function Session({ session }: { session: DaySession }) {
  const look = LOOKS[session.state];
  const hasReason = session.note && ["skipped", "failed", "waiting"].includes(session.state);
  const state = (
    <>
      <look.icon size={14} className={cn("mt-0.5 shrink-0", session.state === "working" && "animate-spin")} aria-hidden="true" />
      <span className="line-clamp-2">{hasReason ? session.note : look.words}</span>
    </>
  );
  return (
    <li className="flex min-w-0 items-start justify-between gap-4 border-t border-border-glass-hover pt-3 sm:block">
      <p className="flex shrink-0 items-baseline gap-2 text-sm font-semibold text-text-primary">
        {session.label}
        <span className="text-xs font-normal tabular-nums text-text-muted">{clock(session.hour)}</span>
      </p>
      {session.postId ? (
        <Link
          href={`/admin/editor/${session.postId}`}
          title={session.title ?? undefined}
          aria-label={`${look.words}: ${session.title}`}
          className={cn("flex items-start gap-1.5 text-sm leading-snug underline-offset-4 hover:underline sm:mt-1.5", look.color)}
        >
          {state}
        </Link>
      ) : (
        <p className={cn("flex items-start gap-1.5 text-sm leading-snug sm:mt-1.5", look.color)}>{state}</p>
      )}
    </li>
  );
}

/* ─── The band ─── */

export type DayBandProps = {
  /** When the server read the data. */
  readAt: Date;
  /** Null until the owner has a schedule: the browser's own time zone is used then. */
  timeZone: string | null;
  hours: number[];
  runs: TodayRun[];
  drafts: number;
  newestDraftId: string | null;
  writer: WriterFacts;
};

export function DayBand({ readAt, timeZone, hours, runs, drafts, newestDraftId, writer }: DayBandProps) {
  // The first render must match the server's, so the browser's clock and zone come right after it
  const [here, setHere] = useState({ now: readAt, zone: timeZone ?? "UTC" });
  useEffect(() => {
    const zone = timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
    const look = () => setHere({ now: new Date(), zone });
    const first = setTimeout(look, 0);
    const timer = setInterval(look, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [timeZone]);

  const { now, zone } = here;
  const nowHour = hourOfDay(now, zone);
  const sessions = useMemo(() => todaysSessions({ now, timeZone: zone, hours, enabled: writer.enabled, runs }), [now, zone, hours, writer.enabled, runs]);
  const status = writerLine({ ...writer, now, timeZone: zone, hours, sessions });
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "long", day: "numeric", month: "long" }).format(now);

  return (
    <section aria-labelledby="today" className="mb-8 overflow-hidden rounded-2xl border border-border-glass bg-bg-brand">
      <div className="flex flex-col gap-5 px-5 pt-6 xl:flex-row xl:items-start xl:justify-between md:px-8 md:pt-8">
        <div className="min-w-0">
          <p className="text-sm text-text-muted">{date}</p>
          <h1 id="today" className="mt-1.5 text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary text-balance md:text-[2.5rem]">
            {headline(drafts)}
          </h1>
          <p className={cn("mt-3 flex items-start gap-2 text-sm leading-snug", status.needsYou ? "text-amber-700 dark:text-amber-300" : "text-text-secondary")}>
            {status.needsYou && <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />}
            <span>
              {status.text}{" "}
              {(status.needsYou || !writer.enabled) && (
                <Link href="/admin/writer" className="font-medium text-text-primary underline decoration-border-glass-hover underline-offset-4 hover:decoration-current">
                  Open AI Writer
                </Link>
              )}
            </span>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {newestDraftId && (
            <Button asChild variant="cta" size="xs">
              <Link href={`/admin/editor/${newestDraftId}`}>Review the newest</Link>
            </Button>
          )}
          <Button asChild variant="outline" size="xs">
            <Link href="/admin/editor/new">
              <Plus size={14} />
              New post
            </Link>
          </Button>
          <Button asChild variant="outline" size="xs">
            <Link href="/admin/jobs/editor/new">
              <Plus size={14} />
              Post a job
            </Link>
          </Button>
        </div>
      </div>

      {/* The day, from midnight to midnight. The list below says the same in words. */}
      <div aria-hidden="true" className="relative mt-9 md:mt-7">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border-glass-hover" />
        <div className="relative mx-8 h-36 md:h-48">
          <svg viewBox={`0 0 ${WIDTH} 100`} preserveAspectRatio="none" className="absolute inset-0 size-full">
            <defs>
              <linearGradient id="daylight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--color-cta-yellow)" stopOpacity="0.3" />
                <stop offset="1" stopColor="var(--color-cta-yellow)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={DAYLIGHT} fill="url(#daylight)" />
            <path d={DAY} fill="none" className="stroke-text-muted/45" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={cn("absolute inset-0", styles.passed)}>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - (nowHour / 24) * 100}% 0 0)` }}>
              <svg viewBox={`0 0 ${WIDTH} 100`} preserveAspectRatio="none" className="size-full">
                <path d={DAY} fill="none" className="stroke-accent-blue-light" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>

          {sessions.map((s) => (
            <span key={s.id}>
              <span
                className="absolute w-px bg-border-glass-hover"
                style={{ left: leftAt(s.hour), top: `${heightAt(s.hour)}%`, bottom: "1.375rem" }}
              />
              <span
                className={cn("absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ring-4 ring-bg-brand", LOOKS[s.state].dot, s.state === "working" && "animate-pulse")}
                style={{ left: leftAt(s.hour), top: `${heightAt(s.hour)}%` }}
              />
              {s.label !== "Write now" && (
                <span className="absolute bottom-0.5 -translate-x-1/2 whitespace-nowrap text-[11px] tabular-nums text-text-muted" style={{ left: leftAt(s.hour) }}>
                  {clock(s.hour).replace(":00", "")}
                </span>
              )}
            </span>
          ))}

          <div className="absolute" style={{ left: leftAt(nowHour), top: `${heightAt(nowHour)}%` }}>
            <div className={cn("absolute -translate-x-1/2 -translate-y-1/2", styles.bulb)}>
              <Bulb />
            </div>
            <span
              className="absolute bottom-8 -translate-x-1/2 whitespace-nowrap rounded-md bg-bg-brand/85 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-text-primary"
            >
              {clock(nowHour)}
            </span>
          </div>
        </div>
      </div>

      {sessions.length > 0 && (
        <ul className="grid gap-x-8 gap-y-3 px-5 pb-6 pt-4 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] sm:gap-y-5 md:px-8 md:pb-7" aria-label="Today's articles">
          {sessions.map((s) => (
            <Session key={s.id} session={s} />
          ))}
        </ul>
      )}
    </section>
  );
}
