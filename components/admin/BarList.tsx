type Row = { label: string; value: number; href?: string };

/**
 * Ranked horizontal bars: the name and its number, with a bar below.
 * One series, so one blue; text keeps the text colours. Data never gets the cut.
 */
export function BarList({
  rows,
  unit,
  emptyText = "No data for this period.",
  className,
}: {
  rows: Row[];
  /** e.g. "views", used in the accessible description of each row */
  unit: string;
  emptyText?: string;
  className?: string;
}) {
  if (rows.length === 0) return <p className="bg-bg-secondary px-6 py-7">{emptyText}</p>;

  const max = Math.max(1, ...rows.map((r) => r.value));

  return (
    <ul className={className}>
      {rows.map((row) => (
        <li key={row.label} aria-label={`${row.label}: ${row.value.toLocaleString("en-US")} ${unit}`} className="py-[9px]">
          <div className="flex items-baseline justify-between gap-4">
            {row.href ? (
              <a href={row.href} target="_blank" rel="noopener noreferrer" className="truncate underline-offset-4 hover:text-text-primary hover:underline">
                {row.label}
              </a>
            ) : (
              <span className="truncate">{row.label}</span>
            )}
            <span className="shrink-0 font-bold text-text-primary tabular-nums">{row.value.toLocaleString("en-US")}</span>
          </div>
          <div className="mt-1.5 h-2" aria-hidden="true">
            <div
              className="h-full rounded-r-[3px] bg-chart"
              style={{ width: `${row.value > 0 ? Math.max((row.value / max) * 100, 1.5) : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
