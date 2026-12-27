"use client";

import Link from "next/link";
import { EmptyState, Panel, StatusBadge, adminTable } from "@/components/admin/AdminUI";
import { cn } from "@/lib/utils";
import { formatCost, plural, stepWords } from "./format";
import type { WriterDetails } from "./WriterClient";

type Row = WriterDetails["history"][number];

function result(row: Row): { status: "ok" | "draft" | "warning" | "error"; label: string; reason: string | null } {
  switch (row.status) {
    case "saved":
      if (row.session === "Humanize") return { status: "ok", label: "Rewritten", reason: null };
      if (!row.post) return { status: "ok", label: "Deleted by you", reason: null };
      return row.post.published ? { status: "ok", label: "Published", reason: null } : { status: "draft", label: "Draft", reason: null };
    case "skipped":
      return { status: "ok", label: "Skipped", reason: row.note };
    case "failed":
      return { status: "error", label: "Failed", reason: row.note };
    case "waiting":
      return { status: "warning", label: "Waiting", reason: row.note };
    default:
      return { status: "warning", label: "Not finished", reason: row.note ?? `At: ${stepWords(row.step).toLowerCase()}` };
  }
}

const VOICES: Record<string, string> = { friend: "Friend", reporter: "Reporter" };

/** The stories a session looked at but did not use, each with the reason. */
function PassedOver({ stories }: { stories: Row["passedOver"] }) {
  return (
    <details className="mt-1 max-w-[46ch] text-sm">
      <summary className="w-fit cursor-pointer text-text-secondary decoration-brand decoration-2 underline-offset-4 hover:underline">{stories.length === 1 ? "1 story" : `${stories.length} stories`} not used</summary>
      <ul className="mt-2 space-y-2">
        {stories.map((s) => (
          <li key={s.title}>
            <span className="block text-text-primary">{s.title}</span>
            <span className="text-text-muted">{s.why}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** What matters less gives way on small screens. */
const COLUMNS = [{ name: "When" }, { name: "Story" }, { name: "Result" }, { name: "Voice", hide: "hidden xl:table-cell" }, { name: "Model", hide: "hidden xl:table-cell" }, { name: "Cost", hide: "hidden lg:table-cell" }];

export default function HistoryTab({ history }: { history: Row[] }) {
  if (history.length === 0) {
    return <EmptyState title="Nothing yet" description="Every session is listed here, with what it wrote or why it was skipped." />;
  }
  return (
    <Panel title="History" description="Every session and every use of Humanize, newest first.">
      <div className={adminTable.wrapper}>
        <table className={adminTable.table}>
          <thead>
            <tr>
              {COLUMNS.map(({ name, hide }) => (
                <th key={name} scope="col" className={cn(adminTable.th, hide)}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.map((row) => {
              const r = result(row);
              return (
                <tr key={row.id} className={adminTable.tr}>
                  <td className={cn(adminTable.td, "align-top whitespace-nowrap text-text-secondary")}>
                    {row.session}
                    <span className="block text-sm text-text-muted">{row.when}</span>
                  </td>
                  <td className={cn(adminTable.td, "min-w-56 align-top")}>
                    {row.post ? (
                      <Link href={`/admin/editor/${row.post.id}`} className="font-[650] text-text-primary decoration-brand decoration-2 underline-offset-4 hover:underline">
                        {row.story}
                      </Link>
                    ) : (
                      <span className="text-text-secondary">{row.story ?? "No story"}</span>
                    )}
                  </td>
                  <td className={cn(adminTable.td, "min-w-40 align-top")}>
                    <StatusBadge status={r.status} label={r.label} />
                    {r.reason && <p className="mt-0.5 max-w-[38ch] text-sm text-text-muted">{r.reason}</p>}
                    {row.passedOver.length > 0 && <PassedOver stories={row.passedOver} />}
                  </td>
                  <td className={cn(adminTable.td, "hidden align-top text-text-secondary xl:table-cell")}>{row.voice ? (VOICES[row.voice] ?? row.voice) : "–"}</td>
                  <td className={cn(adminTable.td, "hidden align-top text-sm text-text-muted xl:table-cell")}>{row.models.length > 0 ? row.models.map((m) => <span key={m} className="block whitespace-nowrap">{m}</span>) : "–"}</td>
                  <td className={cn(adminTable.td, "hidden align-top whitespace-nowrap text-text-secondary tabular-nums lg:table-cell")}>
                    {formatCost(row.costUsd)}
                    <span className="block text-sm text-text-muted">{plural(row.requests, "request")}</span>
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
