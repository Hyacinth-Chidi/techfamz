"use client";

import { useState } from "react";
import { saveHumanizerGuide } from "@/app/admin/writer-actions";
import { Panel, adminTextareaClass } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { WriterDetails } from "./WriterClient";

export default function HumanizerTab({ guide }: { guide: WriterDetails["guide"] }) {
  const confirm = useConfirm();
  const [text, setText] = useState(guide.text);
  const [shown, setShown] = useState(guide.text);
  const [saving, setSaving] = useState(false);
  // After a save or a restore, the page brings the stored guide
  if (guide.text !== shown) {
    setShown(guide.text);
    setText(guide.text);
  }

  async function save(value: string | null, message: string) {
    setSaving(true);
    await runAction(saveHumanizerGuide(value), message);
    setSaving(false);
  }

  async function restore() {
    const yes = await confirm({ title: "Restore the default guide?", description: "Your own changes to the guide will be lost.", confirmLabel: "Restore", destructive: true });
    if (yes) await save(null, "Default guide restored");
  }

  return (
    <Panel title="Humanizer guide" description="The AI rewrites every draft with these instructions. The Humanize button in the post editor uses them too.">
      <div className="space-y-5">
        <label htmlFor="humanizer-guide" className="sr-only">
          Humanizer guide
        </label>
        <textarea id="humanizer-guide" rows={26} spellCheck className={cn(adminTextareaClass, "px-5 py-4 leading-relaxed")} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button disabled={saving || text === guide.text} onClick={() => save(text, "Guide saved")}>
            Save guide
          </Button>
          <Button variant="outline" disabled={saving || guide.isDefault} onClick={restore}>
            Restore the default
          </Button>
          <span className={cn("text-[0.9375rem]", text !== guide.text ? "font-[650] text-warn" : "text-text-muted")}>{text !== guide.text ? "Not saved yet" : guide.isDefault ? "This is the default guide" : "This is your own version"}</span>
        </div>
      </div>
    </Panel>
  );
}
