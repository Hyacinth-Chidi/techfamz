"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FOUR, LaneArm, UP_TO_THREE, type LaneLook } from "@/components/admin/ArmLane";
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

/** What happened, in words: the title, or why there is none. */
function whatHappened(s: DaySession) {
  if (s.title && (s.state === "draft" || s.state === "published")) return `${WORDS[s.state]}: ${s.title}`;
  if (s.note && (s.state === "skipped" || s.state === "failed" || s.state === "waiting")) return s.note;
  return WORDS[s.state];
}

const NO_ARTICLE: SessionState[] = ["skipped", "failed", "missed"];

function Session({ session, tone, look, first }: { session: DaySession; tone: SessionTone; look: LaneLook; first: boolean }) {
  const words = whatHappened(session);
  return (
    <LaneArm tone={tone} look={look} first={first} title={session.label} aside={clock(session.hour)} problem={tone === "soft" && NO_ARTICLE.includes(session.state)}>
      {session.postId ? (
        <Link href={`/admin/editor/${session.postId}`} title={session.title ?? undefined} className="outline-none after:absolute after:inset-0 hover:underline hover:underline-offset-4">
          {words}
        </Link>
      ) : (
        words
      )}
    </LaneArm>
  );
}

/** Four fit next to each other. Five or more get a second row, and so on. */
function inRows(count: number) {
  return count > 4 ? Math.ceil(count / Math.ceil(count / 4)) : count;
}

function Sessions({ sessions }: { sessions: DaySession[] }) {
  const tones = sessionTone(sessions);
  const perRow = inRows(sessions.length);
  const look = perRow === 4 ? FOUR : UP_TO_THREE;
  return (
    <div className="@container mb-11">
      <ol className={cn(look.grid, perRow < 3 && "@3xl:grid-cols-2")} aria-label="Today's articles">
        {sessions.map((s, i) => (
          <Session key={s.id} session={s} tone={tones[i]} look={look} first={i % perRow === 0} />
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
  /** How many people wrote and have no answer yet. */
  enquiries: number;
  newestDraftId: string | null;
  writer: WriterFacts;
};

export function TodayBand({ readAt, timeZone, hours, runs, drafts, enquiries, newestDraftId, writer }: TodayBandProps) {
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
            {headline(drafts, enquiries)}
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
          {enquiries > 0 ? (
            <Button asChild>
              <Link href="/admin/enquiries">Open enquiries</Link>
            </Button>
          ) : (
            newestDraftId && (
              <Button asChild>
                <Link href={`/admin/editor/${newestDraftId}`}>Review the newest draft</Link>
              </Button>
            )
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
