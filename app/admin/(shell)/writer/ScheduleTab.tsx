"use client";

import { useState } from "react";
import { saveWriterSchedule } from "@/app/admin/writer-actions";
import { Panel, adminInputClass, adminLabelClass } from "@/components/admin/AdminUI";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { sessionLabel, type SessionLabel } from "@/lib/writer/schedule";
import { formatHour } from "./format";
import type { WriterDetails } from "./WriterClient";

const PARTS: SessionLabel[] = ["Morning", "Afternoon", "Evening"];
const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const NONE = "none";

/** Only shown after a click, so the browser's own time zone can be used here. */
export default function ScheduleTab({ schedule }: { schedule: WriterDetails["schedule"] }) {
  const [hours, setHours] = useState(() => PARTS.map((part) => schedule.hours.find((h) => sessionLabel(h) === part) ?? null));
  const [timeZone, setTimeZone] = useState(() => (schedule.isNew ? Intl.DateTimeFormat().resolvedOptions().timeZone : schedule.timeZone));
  const [maxWaiting, setMaxWaiting] = useState(String(schedule.maxWaiting));
  const [zones] = useState(() => [...new Set(["UTC", timeZone, ...Intl.supportedValuesOf("timeZone")])].sort());
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await runAction(saveWriterSchedule(hours.filter((h) => h !== null), timeZone, Number(maxWaiting)), "Schedule saved");
    setSaving(false);
  }

  return (
    <Panel title="Schedule" description="One article per session. A session starts within the hour you choose.">
      <form onSubmit={submit} className="max-w-xl space-y-5 p-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {PARTS.map((part, i) => (
            <div key={part}>
              <label htmlFor={`session-${part}`} className={adminLabelClass}>
                {part}
              </label>
              <select
                id={`session-${part}`}
                className={adminInputClass}
                value={hours[i] ?? NONE}
                onChange={(e) => setHours(hours.map((h, j) => (j === i ? (e.target.value === NONE ? null : Number(e.target.value)) : h)))}
              >
                <option value={NONE}>No session</option>
                {HOURS.filter((h) => sessionLabel(h) === part).map((h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div>
          <label htmlFor="writer-zone" className={adminLabelClass}>
            Time zone
          </label>
          <select id="writer-zone" className={adminInputClass} value={timeZone} onChange={(e) => setTimeZone(e.target.value)}>
            {zones.map((z) => (
              <option key={z} value={z}>
                {z.replaceAll("_", " ")}
              </option>
            ))}
          </select>
          {schedule.isNew && <p className="mt-1 text-xs text-text-muted">Taken from this browser.</p>}
        </div>
        <div>
          <label htmlFor="writer-waiting" className={adminLabelClass}>
            Pause when this many drafts are waiting for you
          </label>
          <input id="writer-waiting" type="number" min={1} max={50} step={1} required className={adminInputClass} value={maxWaiting} onChange={(e) => setMaxWaiting(e.target.value)} />
          <p className="mt-1 text-xs text-text-muted">Publish or delete some, and the next session writes again. Write now always works.</p>
        </div>
        <Button type="submit" size="xs" disabled={saving}>
          {saving ? "Saving…" : "Save schedule"}
        </Button>
      </form>
    </Panel>
  );
}
