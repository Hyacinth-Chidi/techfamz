"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { continueWriterRun, getWriterRun, type RunView } from "@/app/admin/writer-actions";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { stepNumber, stepWords } from "./format";

const POLL_MS = 2000;
/** Between two steps nobody holds the run for a moment, so one quiet look means nothing. */
const QUIET_LOOKS = 2;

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

  const problem = ended || stopped;
  const title = !problem
    ? `${stepWords(run?.step ?? "collect")}…`
    : run?.status === "skipped"
      ? "No article this time"
      : run?.status === "failed"
        ? "This article could not be finished"
        : run?.status === "waiting"
          ? "Waiting"
          : `Stopped at: ${stepWords(run?.step ?? "collect").toLowerCase()}`;
  const detail = !problem
    ? `${stepNumber(run?.step ?? "collect")}. This can take a few minutes. You can leave this page, the article will be finished anyway.`
    : (run?.note ?? "The server stopped before this step was done.");

  return (
    <div role="status" className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border-glass bg-bg-card px-4 py-3">
      {problem ? (
        <AlertCircle size={18} className="shrink-0 text-amber-500" aria-hidden="true" />
      ) : (
        <Loader2 size={18} className="shrink-0 animate-spin text-accent-blue-light" aria-hidden="true" />
      )}
      <div className="min-w-0 flex-1 basis-56">
        <p className="text-sm font-medium text-text-primary">{title}</p>
        <p className="mt-0.5 text-xs text-text-muted">{detail}</p>
      </div>
      {stopped && (
        <Button size="xs" onClick={goOn} disabled={continuing}>
          Continue
        </Button>
      )}
      {ended && (
        <Button variant="outline" size="xs" onClick={onClose}>
          Close
        </Button>
      )}
    </div>
  );
}
