"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { ActionResult } from "@/app/admin/actions";
import { adminInputClass, adminLabelClass, adminTextareaClass, FieldNote } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";

/** One field with its name above it and, when it needs one, a note below it. */
export function Field({
  label,
  note,
  value,
  onChange,
  rows,
  ...props
}: {
  label: string;
  note?: string;
  value: string;
  onChange: (value: string) => void;
  /** With a number of rows it is a text of several lines. */
  rows?: number;
  id?: string;
  placeholder?: string;
  type?: string;
  inputMode?: "url";
}) {
  const ownId = useId();
  const id = props.id ?? ownId;
  const shared = { ...props, id, value, "aria-describedby": note ? `${id}-note` : undefined };
  return (
    <div>
      <label htmlFor={id} className={adminLabelClass}>
        {label}
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} className={adminTextareaClass} />
      ) : (
        <input type="text" {...shared} onChange={(e) => onChange(e.target.value)} className={adminInputClass} />
      )}
      {note && <FieldNote id={`${id}-note`}>{note}</FieldNote>}
    </div>
  );
}

/** A choice of a few words, all visible at once. */
export function Choice({ legend, options, value, onChange }: { legend: string; options: { value: string; label: string }[]; value: string; onChange: (value: string) => void }) {
  const name = useId();
  return (
    <fieldset>
      <legend className={adminLabelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative cursor-pointer border-[1.5px] border-border-glass-hover px-4 py-2.5 text-[0.9375rem] font-semibold text-text-primary transition-colors hover:border-text-primary has-checked:border-text-primary has-checked:bg-text-primary has-checked:text-bg-primary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus)"
          >
            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} className="absolute inset-0 cursor-pointer opacity-0" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The state of a form for one service or product: what is typed, whether it is saved, and why it could not be.
 * After saving it goes back to the list.
 */
export function useEntryForm<T extends { name: string; status: string }>(o: { initial: T; list: string; save: (form: T) => Promise<ActionResult<unknown>> }) {
  const router = useRouter();
  const confirm = useConfirm();
  const [form, setForm] = useState(o.initial);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // The browser asks before it closes a page with unsaved words
  useEffect(() => {
    if (!dirty) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [dirty]);

  const change = (part: Partial<T> | ((now: T) => Partial<T>)) => {
    setForm((now) => ({ ...now, ...(typeof part === "function" ? part(now) : part) }));
    setDirty(true);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const result = await o.save(form);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setDirty(false);
      toast.success(form.status === "hidden" ? `${form.name.trim()} is saved. It is still hidden.` : `${form.name.trim()} is saved and on the site.`);
      router.push(o.list);
    } catch (err) {
      console.error(err);
      setError("Couldn't reach the server. Check your connection and try again. What you typed is still here.");
    } finally {
      setSaving(false);
    }
  }

  async function leave(e: React.MouseEvent<HTMLAnchorElement>) {
    // Clicks that open a new tab go through, and nobody is asked when nothing changed
    if (!dirty || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const discard = await confirm({
      title: "Discard unsaved changes?",
      description: "Your changes haven't been saved and will be lost.",
      confirmLabel: "Discard changes",
      destructive: true,
    });
    if (!discard) return;
    setDirty(false);
    router.push(o.list);
  }

  return { form, change, dirty, saving, error, submit, leave };
}
