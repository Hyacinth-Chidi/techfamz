"use client";

import { useEffect, useState } from "react";
import { getHumanized } from "@/app/admin/writer-actions";
import { Segmented } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Habits } from "@/lib/writer/checks";
import type { HumanizeJob } from "@/lib/writer/humanize-run";

const POLL_MS = 2000;

type Side = "old" | "new";

/** The writing habits that changed, as "Long dashes 12 → 0". */
function habitChanges(before: Habits, after: Habits): string[] {
  const rows: [string, number, number][] = [
    ["Words", before.words, after.words],
    ["Long dashes", before.emDashes, after.emDashes],
    ["“Not only X, but Y”", before.notXButY, after.notXButY],
    ["Lists of three", before.listsOfThree, after.listsOfThree],
    ["Stock phrases", before.stockPhrases.length, after.stockPhrases.length],
    ["Slow openings", before.sceneSetting, after.sceneSetting],
    ["Sign-offs", before.signOffs, after.signOffs],
  ];
  return rows.filter(([, a, b]) => a !== b).map(([label, a, b]) => `${label} ${a.toLocaleString("en-US")} → ${b.toLocaleString("en-US")}`);
}

/**
 * Shows the rewrite next to the text that is in the editor now. The server does the work, and
 * nothing in the post changes until the owner chooses the new version and saves.
 */
export function HumanizeDialog({
  jobId,
  oldHtml,
  onUse,
  onRetry,
  onClose,
}: {
  /** Null while the job is being started. */
  jobId: string | null;
  oldHtml: string;
  onUse: (html: string) => void;
  onRetry: () => void;
  onClose: () => void;
}) {
  const [job, setJob] = useState<HumanizeJob>({ status: "working" });
  const [side, setSide] = useState<Side>("new");

  useEffect(() => {
    if (!jobId) return;
    let left = false;
    let timer: ReturnType<typeof setTimeout>;
    const look = async () => {
      // A failed look is only a bad connection, so look again
      const latest = await getHumanized(jobId).catch(() => null);
      if (left) return;
      if (latest) setJob(latest);
      if (!latest || latest.status === "working") timer = setTimeout(look, POLL_MS);
    };
    timer = setTimeout(look, POLL_MS);
    return () => {
      left = true;
      clearTimeout(timer);
    };
  }, [jobId]);

  const ready = job.status === "ready" ? job.result : null;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn("flex max-h-[90vh] flex-col gap-0 overflow-hidden bg-bg-primary p-0", ready ? "h-[90vh] sm:max-w-6xl" : "sm:max-w-md")}
        // A click beside the window must not throw away a finished rewrite
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogTitle className="shrink-0 pt-6 pr-14 pl-6">
          {ready ? "Your post, rewritten" : job.status === "failed" ? "No new version this time" : "Rewriting your post…"}
        </DialogTitle>

        {!ready && (
          <div className="px-6 pt-3 pb-7" role="status">
            <DialogDescription className={cn(job.status === "failed" && "text-warn")}>
              {job.status === "failed" ? job.error : "This can take a few minutes. Your post stays as it is until you choose the new version."}
            </DialogDescription>
          </div>
        )}

        {ready && (
          <>
            <div className="shrink-0 space-y-2 border-b border-border-glass px-6 pt-2 pb-4">
              <DialogDescription>
                Read the new version before you use it. Images, tables, links and code are the same in both.
              </DialogDescription>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-text-muted tabular-nums">
                {habitChanges(ready.before, ready.after).map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
              {ready.missing.length > 0 && (
                <p className="text-[0.9375rem] font-[650] text-warn">Numbers that are not in the new version: {ready.missing.join(", ")}</p>
              )}
              <div className="-mb-4 pt-1 md:hidden">
                <Segmented
                  value={side}
                  onChange={setSide}
                  options={[
                    { value: "old", label: "Now" },
                    { value: "new", label: "New version" },
                  ]}
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="grid min-h-full md:grid-cols-2 md:divide-x md:divide-border-glass">
                {(
                  [
                    ["old", "Now", oldHtml],
                    ["new", "New version", ready.html],
                  ] as const
                ).map(([key, label, html]) => (
                  <section key={key} aria-label={label} className={cn("min-w-0 px-6 py-6 md:block", side !== key && "hidden")}>
                    <h3 className="mb-4 hidden text-xl [font-stretch:110%] md:block">{label}</h3>
                    <div className="prose article text-base" dangerouslySetInnerHTML={{ __html: html }} />
                  </section>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-glass px-6 py-4">
          {ready ? (
            <>
              <Button onClick={() => onUse(ready.html)}>Use this version</Button>
              <Button variant="outline" onClick={onClose}>
                Keep the old one
              </Button>
            </>
          ) : (
            <>
              {job.status === "failed" && <Button onClick={onRetry}>Try again</Button>}
              <Button variant="outline" onClick={onClose}>
                {job.status === "failed" ? "Close" : "Stop waiting"}
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
