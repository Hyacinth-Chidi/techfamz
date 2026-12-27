// Adapted from Animata Donut Chart (MIT): https://animata.design/docs/graphs/donut-chart
// Changes: colours from the theme, square ends, an accessible label, no animation.

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DonutChartProps {
  size: number;
  /** 0–100 */
  progress: number;
  /** Accessible description, e.g. "18 of 20 posts published (90%)" */
  label: string;
  strokeWidth?: number;
  className?: string;
  children?: ReactNode;
}

export default function DonutChart({ size, progress, label, strokeWidth = 9, className, children }: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius * 2;
  const share = Math.min(100, Math.max(0, progress)) / 100;
  const ring = { r: radius, cx: size / 2, cy: size / 2, strokeWidth, fill: "none" };

  return (
    <div className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={label}>
        <circle {...ring} className="stroke-border-glass" />
        {share > 0 && <circle {...ring} className="stroke-chart" strokeDasharray={`${circumference * share} ${circumference}`} />}
      </svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
}
