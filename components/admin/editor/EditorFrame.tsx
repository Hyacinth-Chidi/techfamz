"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** The row above an editor: the way back and the state on the left, what you can do on the right. */
export function EditorHeader({ heading, back, state, actions }: { heading: string; back: React.ReactNode; state?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-x-8 gap-y-5 lg:flex-row lg:items-center lg:justify-between">
      <h1 className="sr-only">{heading}</h1>
      <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.96875rem]">
        {back}
        {state}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
    </div>
  );
}

/** The two columns of an editor: the text, and its settings beside it. */
export const editorColumns = "grid grid-cols-1 items-start gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]";

export const unsavedClass = "font-[650] text-warn";

/** The title, as large as it will look. It is a text area, so a long title wraps. */
export function TitleField({
  value,
  onChange,
  onEnter,
  label,
  invalid,
  className,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "onChange" | "rows"> & {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Enter moves on to the text instead of adding a line. */
  onEnter: () => void;
  label: string;
  invalid?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Grow with the text, also when the column gets another width
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    };
    fit();
    let width = el.clientWidth;
    const watch = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      fit();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [value]);

  return (
    <div className={cn("border-b-[3px] pb-3 transition-colors focus-within:border-(--focus)", invalid ? "border-danger" : "border-border-glass", className)}>
      <label htmlFor={props.id} className="sr-only">
        {label}
      </label>
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\s*\n+\s*/g, " "))}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onEnter();
          }
        }}
        aria-invalid={invalid || undefined}
        className="block w-full resize-none overflow-hidden bg-transparent text-[clamp(1.6875rem,3vw,2.5rem)] leading-[1.12] font-[750] tracking-[-0.022em] text-text-primary [font-stretch:112%] placeholder:text-text-muted focus-visible:outline-none"
        {...props}
      />
    </div>
  );
}
