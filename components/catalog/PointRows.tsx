import type { Pair } from "@/lib/catalog/text";

/** Points as wide rows: the heading on the left, what it means on the right. */
export function PointRows({ points }: { points: Pair[] }) {
  return (
    <div className="rows">
      {points.map((point, i) => (
        <div key={i} className="grid gap-x-10 gap-y-1.5 py-6 md:grid-cols-[1.15fr_1fr] md:items-baseline">
          <h3 className="display display-3 min-w-0 break-words">{point.name}</h3>
          {point.text && <p className="min-w-0 break-words">{point.text}</p>}
        </div>
      ))}
    </div>
  );
}
