"use client";

import Link from "next/link";
import { History } from "lucide-react";
import { EmptyState, Panel, StatusBadge, adminTable } from "@/components/admin/AdminUI";
import { formatCost, plural, stepWords } from "./format";
import type { WriterDetails } from "./WriterClient";

type Row = WriterDetails["history"][number];

function result(row: Row): { status: "ok" | "draft" | "warning" | "error"; label: string; reason: string | null } {
  switch (row.status) {
    case "saved":
      if (row.session === "Humanize") return { status: "ok", label: "Rewritten", reason: null };
      if (!row.post) return { status: "draft", label: "Deleted by you", reason: null };
      return row.post.published ? { status: "ok", label: "Published", reason: null } : { status: "draft", label: "Draft", reason: null };
    case "skipped":
      return { status: "draft", label: "Skipped", reason: row.note };
    case "failed":
      return { status: "error", label: "Failed", reason: row.note };
    case "waiting":
      return { status: "warning", label: "Waiting", reason: row.note };
    default:
      return { status: "warning", label: "Not finished", reason: row.note ?? `At: ${stepWords(row.step).toLowerCase()}` };
  }
}

const VOICES: Record<string, string> = { friend: "Friend", reporter: "Reporter" };

export default function HistoryTab({ history }: { history: Row[] }) {
  if (history.length === 0) {
    return (
      <Panel>
        <EmptyState icon={History} title="Nothing yet" description="Every session is listed here, with what it wrote or why it was skipped." />
      </Panel>
    );
  }
  return (
    <Panel title="History" description={`The last ${history.length === 1 ? "session" : `${history.length} sessions`}, newest first.`}>
      <div className={adminTable.wrapper}>
        <table className={adminTable.table}>
          <thead>
            <tr>
              {["When", "Story", "Result", "Voice", "Model", "Cost"].map((h) => (
                <th key={h} scope="col" className={adminTable.th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.map((row) => {
              const r = result(row);
              return (
                <tr key={row.id} className={adminTable.tr}>
                  <td className={`${adminTable.td} whitespace-nowrap text-text-secondary`}>
                    {row.session}
                    <span className="block text-xs text-text-muted">{row.when}</span>
                  </td>
                  <td className={`${adminTable.td} min-w-56`}>
                    {row.post ? (
                      <Link href={`/admin/editor/${row.post.id}`} className="font-medium text-text-primary hover:text-accent-blue-light">
                        {row.story}
                      </Link>
                    ) : (
                      <span className="text-text-secondary">{row.story ?? "No story"}</span>
                    )}
                  </td>
                  <td className={`${adminTable.td} min-w-36`}>
                    <StatusBadge status={r.status} label={r.label} />
                    {r.reason && <p className="mt-0.5 text-xs text-text-muted">{r.reason}</p>}
                  </td>
                  <td className={`${adminTable.td} text-text-secondary`}>{row.voice ? (VOICES[row.voice] ?? row.voice) : "–"}</td>
                  <td className={`${adminTable.td} text-xs text-text-muted`}>{row.models.length > 0 ? row.models.map((m) => <span key={m} className="block whitespace-nowrap">{m}</span>) : "–"}</td>
                  <td className={`${adminTable.td} whitespace-nowrap tabular-nums text-text-secondary`}>
                    {formatCost(row.costUsd)}
                    <span className="block text-xs text-text-muted">{plural(row.requests, "request")}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
