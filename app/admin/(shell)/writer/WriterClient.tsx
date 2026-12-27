"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setWriterEnabled, startWriterRun, type getWriterDetails, type getWriterOverview, type RunView } from "@/app/admin/writer-actions";
import { PageHeader } from "@/components/admin/AdminUI";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { formatCost, formatHour } from "./format";
import HistoryTab from "./HistoryTab";
import HumanizerTab from "./HumanizerTab";
import OnOff from "./OnOff";
import OverviewTab from "./OverviewTab";
import RunProgress from "./RunProgress";
import ScheduleTab from "./ScheduleTab";
import TopicsTab from "./TopicsTab";

export type WriterOverview = Awaited<ReturnType<typeof getWriterOverview>>;
export type WriterDetails = Awaited<ReturnType<typeof getWriterDetails>>;

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "topics", label: "Topics and sources" },
  { id: "schedule", label: "Schedule" },
  { id: "humanizer", label: "Humanizer" },
  { id: "history", label: "History" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function WriterClient({ overview, details }: { overview: WriterOverview; details: WriterDetails }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  // A tab stays loaded once opened, so text that is not saved yet survives a look at another tab
  const [opened, setOpened] = useState<TabId[]>(["overview"]);
  const [busy, setBusy] = useState<"power" | "write" | null>(null);
  const [runId, setRunId] = useState(overview.run?.id ?? null);
  const { enabled, next } = overview;

  async function togglePower() {
    setBusy("power");
    await runAction(setWriterEnabled(!enabled, Intl.DateTimeFormat().resolvedOptions().timeZone), enabled ? "The AI writer is off" : "The AI writer is on");
    setBusy(null);
  }

  function openTab(id: TabId) {
    setTab(id);
    if (!opened.includes(id)) setOpened([...opened, id]);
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

  const panels: Record<TabId, () => React.ReactNode> = {
    overview: () => <OverviewTab overview={overview} />,
    topics: () => <TopicsTab topics={details.topics} categories={details.categories} />,
    schedule: () => <ScheduleTab schedule={details.schedule} />,
    humanizer: () => <HumanizerTab guide={details.guide} />,
    history: () => <HistoryTab history={details.history} />,
  };

  return (
    <div>
      <PageHeader
        title="AI Writer"
        description={`${schedule}.${enabled && overview.collected ? ` Headlines collected ${overview.collected}.` : ""} This month: ${formatCost(overview.monthCostUsd)}.`}
        actions={
          <>
            <OnOff on={enabled} label="Daily articles" showLabel disabled={busy !== null} onClick={togglePower} />
            <Button onClick={writeNow} disabled={busy !== null || runId !== null}>
              {busy === "write" ? "Starting…" : "Write now"}
            </Button>
          </>
        }
      />

      {runId && <RunProgress key={runId} id={runId} initial={overview.run?.id === runId ? overview.run : null} onEnd={onEnd} onClose={() => setRunId(null)} />}

      <div role="tablist" aria-label="AI Writer" className="mb-9 flex gap-x-[22px] overflow-x-auto border-b border-border-glass [scrollbar-width:none]">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`writer-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`writer-panel-${t.id}`}
            onClick={() => openTab(t.id)}
            className="tab -mb-px shrink-0 cursor-pointer focus-visible:outline-offset-[-3px]"
          >
            {t.label}
          </button>
        ))}
      </div>

      {TABS.map(({ id }) => (
        <div key={id} role="tabpanel" id={`writer-panel-${id}`} aria-labelledby={`writer-tab-${id}`} hidden={tab !== id}>
          {opened.includes(id) && panels[id]()}
        </div>
      ))}
    </div>
  );
}
