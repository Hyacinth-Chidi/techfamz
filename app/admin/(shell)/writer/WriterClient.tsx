"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setWriterEnabled, startWriterRun, type getWriterOverview, type RunView } from "@/app/admin/writer-actions";
import { PageHeader } from "@/components/admin/AdminUI";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatCost, formatHour } from "./format";
import OverviewTab from "./OverviewTab";
import RunProgress from "./RunProgress";

export type WriterOverview = Awaited<ReturnType<typeof getWriterOverview>>;

const TABS = [{ id: "overview", label: "Overview" }] as const;
type TabId = (typeof TABS)[number]["id"];

export default function WriterClient({ overview }: { overview: WriterOverview }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [busy, setBusy] = useState<"power" | "write" | null>(null);
  const [runId, setRunId] = useState(overview.run?.id ?? null);
  const { enabled, next } = overview;

  async function togglePower() {
    setBusy("power");
    await runAction(setWriterEnabled(!enabled), enabled ? "The AI writer is off" : "The AI writer is on");
    setBusy(null);
  }

  async function writeNow() {
    setBusy("write");
    const result = await runAction(startWriterRun());
    if (result) setRunId(result.data.id);
    setBusy(null);
  }

  function onEnd(run: RunView) {
    if (run.status === "saved") {
      setRunId(null);
      toast.success("Your draft is ready");
    }
    router.refresh();
  }

  const schedule = !enabled ? "Switched off" : next ? `Next session: ${next.label}, ${formatHour(next.hour)}` : "No session times set";

  return (
    <div>
      <PageHeader
        title="AI Writer"
        description={`${schedule} · This month: ${formatCost(overview.monthCostUsd)}`}
        actions={
          <>
            <Button variant="outline" size="xs" onClick={togglePower} disabled={busy !== null} role="switch" aria-checked={enabled} aria-label="Write articles on schedule">
              <span className={cn("h-1.5 w-1.5 rounded-full", enabled ? "bg-emerald-500" : "bg-text-muted")} aria-hidden="true" />
              {enabled ? "On" : "Off"}
            </Button>
            <Button variant="cta" size="xs" onClick={writeNow} disabled={busy !== null || runId !== null}>
              {busy === "write" ? "Starting…" : "Write now"}
            </Button>
          </>
        }
      />

      {runId && <RunProgress key={runId} id={runId} initial={overview.run?.id === runId ? overview.run : null} onEnd={onEnd} onClose={() => setRunId(null)} />}

      <div role="tablist" aria-label="AI Writer" className="mb-6 flex gap-5 overflow-x-auto border-b border-border-glass">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`writer-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="writer-panel"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px h-9 shrink-0 border-b-2 text-sm transition-colors outline-none focus-visible:text-accent-blue-light",
              tab === t.id ? "border-accent-blue font-medium text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="writer-panel" aria-labelledby={`writer-tab-${tab}`}>
        {tab === "overview" && <OverviewTab overview={overview} />}
      </div>
    </div>
  );
}
