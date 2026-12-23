"use client";

import { useEffect, useState } from "react";
import { AlertCircle, LoaderCircle, WandSparkles } from "lucide-react";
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
        className={cn("flex max-h-[90vh] flex-col gap-0 overflow-hidden border border-border-glass bg-bg-primary p-0 ring-0", ready ? "h-[90vh] sm:max-w-6xl" : "sm:max-w-md")}
        // A click beside the window must not throw away a finished rewrite
        onInteractOutside={(event) => event.preventDefault()}
      >
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border-glass pl-4 pr-14">
          <WandSparkles size={14} className="text-text-muted" aria-hidden="true" />
          <DialogTitle className="text-sm font-semibold text-text-primary">Humanize</DialogTitle>
        </div>

        {!ready && (
          <div className="flex gap-3 px-4 py-6" role="status">
            {job.status === "failed" ? (
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
            ) : (
              <LoaderCircle size={18} className="mt-0.5 shrink-0 animate-spin text-accent-blue-light" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-text-primary">{job.status === "failed" ? "No new version this time" : "Rewriting your post…"}</p>
              <DialogDescription className="mt-1 text-sm text-text-muted">
                {job.status === "failed" ? job.error : "This can take a few minutes. Your post stays as it is until you choose the new version."}
              </DialogDescription>
            </div>
          </div>
        )}

        {ready && (
          <>
            <div className="shrink-0 space-y-1.5 border-b border-border-glass px-4 py-3 md:px-6">
              <DialogDescription className="text-sm text-text-secondary">
                Read the new version before you use it. Images, tables, links and code are the same in both.
              </DialogDescription>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-text-muted">
                {habitChanges(ready.before, ready.after).map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
              {ready.missing.length > 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-400">Numbers that are not in the new version: {ready.missing.join(", ")}</p>
              )}
              <div className="pt-1 md:hidden">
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
              <div className="grid md:grid-cols-2 md:divide-x md:divide-border-glass">
                {(
                  [
                    ["old", "Now", oldHtml],
                    ["new", "New version", ready.html],
                  ] as const
                ).map(([key, label, html]) => (
                  <section key={key} aria-label={label} className={cn("min-w-0 px-4 py-5 md:block md:px-6", side !== key && "hidden")}>
                    <h3 className="mb-3 hidden text-xs font-semibold text-text-muted md:block">{label}</h3>
                    <div className="prose article text-[0.9375rem]" dangerouslySetInnerHTML={{ __html: html }} />
                  </section>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex shrink-0 justify-end gap-2 border-t border-border-glass bg-bg-secondary px-4 py-3">
          {ready ? (
            <>
              <Button variant="outline" size="xs" onClick={onClose}>
                Keep the old one
              </Button>
              <Button size="xs" onClick={() => onUse(ready.html)}>
                Use this version
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="xs" onClick={onClose}>
                {job.status === "failed" ? "Close" : "Stop waiting"}
              </Button>
              {job.status === "failed" && (
                <Button size="xs" onClick={onRetry}>
                  Try again
                </Button>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
