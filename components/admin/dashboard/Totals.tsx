import Link from "next/link";
import { Panel } from "@/components/admin/AdminUI";

type Total = { label: string; href: string; total: number; hint?: string };

/** The big numbers of the whole site. The months behind them stand on the Analytics page. */
export function Totals({ rows }: { rows: Total[] }) {
  return (
    <Panel title="All time">
      <ul className="rows">
        {rows.map((row) => (
          <li key={row.label}>
            <Link href={row.href} className="group flex items-baseline justify-between gap-4 py-[13px]">
              <span className="min-w-0">
                <span className="title-link">{row.label}</span>
                {row.hint && <span className="block text-sm text-text-muted">{row.hint}</span>}
              </span>
              <span className="display text-[1.75rem] leading-none tabular-nums">{row.total.toLocaleString("en-US")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
