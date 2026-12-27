"use client";

import { useEffect, useRef, useState } from "react";
import { continueWriterRun, getWriterRun, type RunView } from "@/app/admin/writer-actions";
import { LaneArm, UP_TO_THREE, type ArmTone } from "@/components/admin/ArmLane";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { stepNumber, stepWords, stepsAround } from "./format";

const POLL_MS = 2000;
/** Between two steps nobody holds the run for a moment, so one quiet look means nothing. */
const QUIET_LOOKS = 2;

const TONES: Record<"done" | "now" | "next", ArmTone> = { done: "done", now: "now", next: "soft" };

const hasEnded = (run: RunView | null) => run !== null && run.status !== "running" && run.status !== "waiting";

/** Shows how far a session is. The server does the work, so leaving the page is safe. */
export default function RunProgress({
  id,
  initial,
  onEnd,
  onClose,
}: {
  id: string;
  initial: RunView | null;
  onEnd: (run: RunView) => void;
  onClose: () => void;
}) {
  const [run, setRun] = useState(initial);
  const [quiet, setQuiet] = useState(0);
  const [continuing, setContinuing] = useState(false);
  const ended = hasEnded(run);
  const stopped = !ended && quiet >= QUIET_LOOKS;

  const reportEnd = useRef(onEnd);
  useEffect(() => {
    reportEnd.current = onEnd;
  });

  useEffect(() => {
    if (ended || stopped) return;
    let left = false;
    let timer: ReturnType<typeof setTimeout>;
    const look = async () => {
      // A failed look is only a bad connection. The next one shows where the session is
      const latest = await getWriterRun(id).catch(() => undefined);
      if (left) return;
      if (latest) {
        setRun(latest);
        setQuiet((n) => (latest.busy ? 0 : n + 1));
        if (hasEnded(latest)) return reportEnd.current(latest);
      }
      timer = setTimeout(look, POLL_MS);
    };
    timer = setTimeout(look, POLL_MS / 2);
    return () => {
      left = true;
      clearTimeout(timer);
    };
  }, [id, ended, stopped]);

  async function goOn() {
    setContinuing(true);
    if (await runAction(continueWriterRun(id))) setQuiet(0);
    setContinuing(false);
  }

  const step = run?.step ?? "collect";

  if (!ended && !stopped) {
    return (
      <section aria-label="The article being written" className="mb-10">
        <div className="@container">
          <ol className={UP_TO_THREE.grid}>
            {stepsAround(step).map((s, i) => (
              <LaneArm key={s.id} tone={TONES[s.state]} look={UP_TO_THREE} first={i === 0} title={s.name} current={s.state === "now"}>
                {s.state === "done" ? "Done" : s.state === "now" ? `${s.words}, ${stepNumber(s.id)}` : s.words}
              </LaneArm>
            ))}
          </ol>
        </div>
        <p className="mt-3.5 text-[0.9375rem] text-text-muted" role="status">
          <span className="sr-only">
            {stepWords(step)}, {stepNumber(step)}.{" "}
          </span>
          This can take a few minutes. You can leave this page, the article will be finished anyway.
        </p>
      </section>
    );
  }

  const title =
    run?.status === "skipped"
      ? "No article this time"
      : run?.status === "failed"
        ? "This article could not be finished"
        : run?.status === "waiting"
          ? "Waiting"
          : `Stopped at ${stepNumber(step)}: ${stepWords(step).toLowerCase()}`;

  return (
    <div role="status" className="cut mb-10 flex flex-wrap items-center gap-x-10 gap-y-4 bg-bg-secondary py-6 pr-16 pl-6 [--c:44px]">
      <div className="min-w-0 flex-1 basis-64">
        <p className="text-lg font-[750] text-warn">{title}</p>
        <p className="mt-1 max-w-[70ch] text-[0.9375rem]">{run?.note ?? "The server stopped before this step was done."}</p>
      </div>
      {stopped ? (
        <Button onClick={goOn} disabled={continuing}>
          Continue
        </Button>
      ) : (
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      )}
    </div>
  );
}
