"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  clock,
  headline,
  sessionTone,
  todaysSessions,
  writerLine,
  type DaySession,
  type SessionState,
  type SessionTone,
  type TodayRun,
  type WriterFacts,
} from "@/lib/dashboard";
import { cn } from "@/lib/utils";

/* ─── Today's sessions: arms in a row ─── */

const WORDS: Record<SessionState, string> = {
  draft: "Draft",
  published: "Published",
  deleted: "You deleted this one",
  skipped: "Skipped",
  failed: "Failed",
  working: "Being written now",
  waiting: "Waiting",
  due: "Starts within the hour",
  missed: "Did not run",
  upcoming: "Still to come",
};

const TONES: Record<SessionTone, string> = {
  done: "bg-text-primary text-bg-primary",
  now: "bg-brand text-white",
  soft: "bg-bg-secondary text-text-secondary",
};

/** What happened, in words: the title, or why there is none. */
function whatHappened(s: DaySession) {
  if (s.title && (s.state === "draft" || s.state === "published")) return `${WORDS[s.state]}: ${s.title}`;
  if (s.note && (s.state === "skipped" || s.state === "failed" || s.state === "waiting")) return s.note;
  return WORDS[s.state];
}

const NO_ARTICLE: SessionState[] = ["skipped", "failed", "missed"];

function Session({ session, tone, wide }: { session: DaySession; tone: SessionTone; wide: string }) {
  const words = whatHappened(session);
  return (
    <li
      className={cn(
        "arm relative min-w-0 pt-3.5 pr-[84px]! pl-[18px]! text-sm leading-snug [--arm-h:98px] has-[:focus-visible]:shadow-[inset_0_0_0_3px_var(--focus)]",
        wide,
        TONES[tone]
      )}
    >
      <p className="flex items-baseline gap-2.5 whitespace-nowrap text-inherit">
        <span className={cn("text-xl leading-tight font-extrabold [font-stretch:120%] @3xl:text-[1.4375rem]", tone === "soft" && "text-text-primary")}>{session.label}</span>
        <span className="tabular-nums">{clock(session.hour)}</span>
      </p>
      <p className={cn("mt-1 line-clamp-2 text-inherit", tone === "soft" && NO_ARTICLE.includes(session.state) && "font-[650] text-warn")}>
        {session.postId ? (
          <Link href={`/admin/editor/${session.postId}`} title={session.title ?? undefined} className="outline-none after:absolute after:inset-0 hover:underline hover:underline-offset-4">
            {words}
          </Link>
        ) : (
          words
        )}
      </p>
    </li>
  );
}

/** Four fit next to each other. Five or more get a second row, and so on. */
function inRows(count: number) {
  return count > 4 ? Math.ceil(count / Math.ceil(count / 4)) : count;
}

type RowLook = { grid: string; first: string; next: string };

// Whole class names, because Tailwind only finds what is written out
const UP_TO_THREE: RowLook = {
  grid: "@3xl:grid-cols-3 @3xl:gap-x-0",
  first: "@3xl:pt-[18px] @3xl:pr-[70px]! @3xl:pl-5! @3xl:[--arm-h:118px]",
  next: "@3xl:arm-next @3xl:pt-[18px] @3xl:pr-[70px]! @3xl:pl-[92px]! @3xl:[--arm-h:118px]",
};
/** Four need more room, or their times are cut off. */
const FOUR: RowLook = {
  grid: "@5xl:grid-cols-4 @5xl:gap-x-0",
  first: "@5xl:pt-[18px] @5xl:pr-[70px]! @5xl:pl-5! @5xl:[--arm-h:118px]",
  next: "@5xl:arm-next @5xl:pt-[18px] @5xl:pr-[70px]! @5xl:pl-[92px]! @5xl:[--arm-h:118px]",
};

function Sessions({ sessions }: { sessions: DaySession[] }) {
  const tones = sessionTone(sessions);
  const perRow = inRows(sessions.length);
  const look = perRow === 4 ? FOUR : UP_TO_THREE;
  return (
    <div className="@container mb-11">
      <ol className={cn("grid gap-1.5", look.grid, perRow < 3 && "@3xl:grid-cols-2")} aria-label="Today's articles">
        {sessions.map((s, i) => (
          <Session key={s.id} session={s} tone={tones[i]} wide={i % perRow === 0 ? look.first : look.next} />
        ))}
      </ol>
    </div>
  );
}

/* ─── The top of the dashboard ─── */

export type TodayBandProps = {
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

export function TodayBand({ readAt, timeZone, hours, runs, drafts, newestDraftId, writer }: TodayBandProps) {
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
  const sessions = useMemo(() => todaysSessions({ now, timeZone: zone, hours, enabled: writer.enabled, runs }), [now, zone, hours, writer.enabled, runs]);
  const status = writerLine({ ...writer, now, timeZone: zone, hours, sessions });
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "long", day: "numeric", month: "long" }).format(now);

  return (
    <section aria-labelledby="today">
      <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0">
          <h1 id="today" className="display text-[clamp(1.6875rem,3.1vw,2.5625rem)]">
            {headline(drafts)}
          </h1>
          <p className="mt-2.5">
            {date}. <span className={status.needsYou ? "font-[650] text-warn" : undefined}>{status.text}</span>{" "}
            {(status.needsYou || !writer.enabled) && (
              <Link href="/admin/writer" className="under">
                Open AI Writer
              </Link>
            )}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center">
          {newestDraftId && (
            <Button asChild>
              <Link href={`/admin/editor/${newestDraftId}`}>Review the newest</Link>
            </Button>
          )}
          <div className="flex gap-6">
            <Button asChild variant="outline">
              <Link href="/admin/editor/new">New post</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/jobs/editor/new">Post a job</Link>
            </Button>
          </div>
        </div>
      </div>

      {sessions.length > 0 && <Sessions sessions={sessions} />}
    </section>
  );
}
