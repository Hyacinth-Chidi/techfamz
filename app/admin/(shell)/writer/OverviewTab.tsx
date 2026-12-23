"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, FileText, RotateCw, Trash2 } from "lucide-react";
import {
  addWriterKey,
  deleteWriterKey,
  moveWriterKey,
  retryWriterKey,
  saveWriterModels,
  setWriterSearch,
  type KeyView,
  type ModelView,
} from "@/app/admin/writer-actions";
import { EmptyState, Panel, adminInputClass, adminLabelClass } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ModelInfo } from "@/lib/writer/openrouter";
import { newsAge, plural } from "./format";
import ModelPicker from "./ModelPicker";
import type { WriterOverview } from "./WriterClient";

const rowClass = "flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3";
const warnClass = "text-xs text-amber-600 dark:text-amber-400";

export default function OverviewTab({ overview }: { overview: WriterOverview }) {
  return (
    <div className="space-y-6">
      <Drafts drafts={overview.drafts} ready={overview.keys.length > 0 && overview.mainModel !== null} />
      <Keys keys={overview.keys} />
      <Models overview={overview} />
    </div>
  );
}

/* ─── Waiting for you ─── */

function Drafts({ drafts, ready }: { drafts: WriterOverview["drafts"]; ready: boolean }) {
  return (
    <Panel title={drafts.length > 0 ? `Waiting for you (${drafts.length})` : "Waiting for you"}>
      {drafts.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No drafts yet"
          description={ready ? "Press Write now for an article, or switch the writer on." : "Add an OpenRouter key and choose a main model below to start."}
        />
      ) : (
        <ul className="divide-y divide-border-glass">
          {drafts.map((d) => (
            <li key={d.postId} className={rowClass}>
              <div className="min-w-0 flex-1 basis-56">
                <p className="text-sm font-medium text-text-primary">{d.title}</p>
                <p className="mt-0.5 text-xs text-text-muted">
                  {[d.topic, d.session, d.newsAgeHours !== null && newsAge(d.newsAgeHours), plural(d.sources, "source")].filter(Boolean).join(" · ")}
                  {d.warnings > 0 && <span className={warnClass}> · {plural(d.warnings, "thing")} to check</span>}
                </p>
              </div>
              <Button asChild variant="outline" size="xs">
                <Link href={`/admin/editor/${d.postId}`} aria-label={`Review ${d.title}`}>
                  Review
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

/* ─── Keys ─── */

const KEY_STATES: Record<KeyView["state"], { dot: string; text: string }> = {
  "in-use": { dot: "bg-emerald-500", text: "In use now" },
  ready: { dot: "bg-text-muted", text: "Ready" },
  "no-credit": { dot: "bg-red-500", text: "Out of credit, skipped" },
  "limit-reached": { dot: "bg-red-500", text: "Reached its limit, skipped" },
  invalid: { dot: "bg-red-500", text: "Not accepted, skipped" },
  unreadable: { dot: "bg-red-500", text: "Enter this key again" },
};

function Keys({ keys }: { keys: KeyView[] }) {
  const confirm = useConfirm();
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);

  async function act(action: Parameters<typeof runAction>[0], message?: string) {
    setBusy(true);
    await runAction(action, message);
    setBusy(false);
  }

  async function remove(key: KeyView) {
    const yes = await confirm({
      title: `Remove "${key.label}"?`,
      description: "The writer will stop using this key. It stays active on OpenRouter until you delete it there.",
      confirmLabel: "Remove",
      destructive: true,
    });
    if (yes) await act(deleteWriterKey(key.id), "Key removed");
  }

  return (
    <Panel title="OpenRouter keys: used from top to bottom" description="When one runs out of credit, the next one takes over.">
      <ul className="divide-y divide-border-glass">
        {keys.map((key, i) => {
          const state = KEY_STATES[key.state];
          const skipped = key.state === "no-credit" || key.state === "limit-reached" || key.state === "invalid";
          return (
            <li key={key.id} className={rowClass}>
              <span className="w-4 text-xs tabular-nums text-text-muted">{i + 1}</span>
              <p className="min-w-0 flex-1 basis-40 truncate text-sm text-text-muted">
                <span className="font-medium text-text-primary">{key.label}</span> ends in {key.last4}
              </p>
              <div className="ml-auto flex items-center">
                <span className="mr-2 inline-flex items-center gap-1.5 text-xs text-text-secondary">
                  <span className={cn("h-1.5 w-1.5 rounded-full", state.dot)} aria-hidden="true" />
                  {state.text}
                </span>
                {skipped && (
                  <Button variant="ghost" size="icon-xs" disabled={busy} onClick={() => act(retryWriterKey(key.id), "The key will be tried again")} aria-label={`Try ${key.label} again`} title="Try again">
                    <RotateCw size={14} />
                  </Button>
                )}
                <Button variant="ghost" size="icon-xs" disabled={busy || i === 0} onClick={() => act(moveWriterKey(key.id, "up"))} aria-label={`Move ${key.label} up`} title="Move up">
                  <ArrowUp size={14} />
                </Button>
                <Button variant="ghost" size="icon-xs" disabled={busy || i === keys.length - 1} onClick={() => act(moveWriterKey(key.id, "down"))} aria-label={`Move ${key.label} down`} title="Move down">
                  <ArrowDown size={14} />
                </Button>
                <Button variant="ghost" size="icon-xs" disabled={busy} onClick={() => remove(key)} aria-label={`Remove ${key.label}`} title="Remove">
                  <Trash2 size={14} />
                </Button>
              </div>
            </li>
          );
        })}
        <li className={rowClass}>
          <Button variant="outline" size="xs" onClick={() => setAdding(true)}>
            Add a key
          </Button>
        </li>
      </ul>
      <AddKeyDialog open={adding} onOpenChange={setAdding} suggestion={keys.length === 0 ? "Main key" : `Key ${keys.length + 1}`} />
    </Panel>
  );
}

function AddKeyDialog({ open, onOpenChange, suggestion }: { open: boolean; onOpenChange: (open: boolean) => void; suggestion: string }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add an OpenRouter key</DialogTitle>
          <DialogDescription>
            Create one at openrouter.ai/keys and give it a spending limit there. It is stored encrypted, and this page only ever shows its last 4 characters.
          </DialogDescription>
        </DialogHeader>
        {/* Mounted only while open, so a typed key is never kept */}
        <AddKeyForm suggestion={suggestion} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function AddKeyForm({ suggestion, onDone }: { suggestion: string; onDone: () => void }) {
  const [label, setLabel] = useState(suggestion);
  const [secret, setSecret] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const result = await runAction(addWriterKey(label, secret), "Key added");
    setSaving(false);
    if (result) onDone();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="writer-key-label" className={adminLabelClass}>
          Name
        </label>
        <input id="writer-key-label" className={adminInputClass} value={label} onChange={(e) => setLabel(e.target.value)} maxLength={60} required />
      </div>
      <div>
        <label htmlFor="writer-key-secret" className={adminLabelClass}>
          Key
        </label>
        <input id="writer-key-secret" type="password" autoComplete="off" spellCheck={false} placeholder="sk-or-…" className={adminInputClass} value={secret} onChange={(e) => setSecret(e.target.value)} required />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" size="xs" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" size="xs" disabled={saving}>
          {saving ? "Checking the key…" : "Add key"}
        </Button>
      </DialogFooter>
    </form>
  );
}

/* ─── Models ─── */

const MAX_BACKUPS = 2;

function Models({ overview }: { overview: WriterOverview }) {
  const confirm = useConfirm();
  const { mainModel, backupModels, modelsKnown, searchEnabled } = overview;
  // Which row the picker is open for: 0 is the main model, 1 and 2 are the backups
  const [picking, setPicking] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const chosen = [mainModel, ...backupModels].filter((m): m is ModelView => m !== null);
  const isPaidBackup = (info: ModelInfo | null) => Boolean(info && !info.free && mainModel?.info?.free);
  const cannotSearch = modelsKnown && chosen.length > 0 && chosen.every((m) => !m.info?.canSearch);

  async function save(ids: string[], message: string) {
    setBusy(true);
    await runAction(saveWriterModels(ids[0], ids.slice(1)), message);
    setBusy(false);
  }

  async function choose(model: ModelInfo) {
    const row = picking ?? 0;
    setPicking(null);
    if (row > 0 && isPaidBackup(model)) {
      const yes = await confirm({
        title: `Use ${model.name} as a backup?`,
        description: "This backup is paid. OpenRouter will charge you when the free model is busy.",
        confirmLabel: "Use it",
      });
      if (!yes) return;
    }
    const ids = chosen.map((m) => m.id);
    ids[row] = model.id;
    await save(ids, row === 0 ? "Main model saved" : "Backup model saved");
  }

  const row = (model: ModelView | null, index: number) => (
    <li key={index} className={rowClass}>
      <div className="min-w-0 flex-1 basis-48">
        <p className="text-sm text-text-muted">
          <span className="font-medium text-text-primary">{index === 0 ? "Main" : backupModels.length > 1 ? `Backup ${index}` : "Backup"}</span>{" "}
          {model ? (model.info?.name ?? model.id) : "Not chosen yet"}
        </p>
        {model && !model.info && modelsKnown && <p className={warnClass}>This model is no longer on OpenRouter. Choose another.</p>}
        {index > 0 && isPaidBackup(model?.info ?? null) && <p className={warnClass}>This backup is paid. OpenRouter will charge you when the free model is busy.</p>}
      </div>
      <div className="ml-auto flex items-center gap-2">
        {model?.info && <span className="mr-1 text-xs text-text-muted">{model.info.free ? "Free" : "Paid"}</span>}
        <Button variant="outline" size="xs" disabled={busy} onClick={() => setPicking(index)} aria-label={`${model ? "Change" : "Choose"} ${index === 0 ? "the main model" : `backup model ${index}`}`}>
          {model ? "Change" : "Choose"}
        </Button>
        {index > 0 && (
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={busy}
            onClick={() => save(chosen.filter((_, i) => i !== index).map((m) => m.id), "Backup removed")}
            aria-label={`Remove backup model ${index}`}
            title="Remove"
          >
            <Trash2 size={14} />
          </Button>
        )}
      </div>
    </li>
  );

  return (
    <Panel title="Models" description="A backup is used when the main model is busy or gone.">
      <ul className="divide-y divide-border-glass">
        {row(mainModel, 0)}
        {backupModels.map((m, i) => row(m, i + 1))}
        {mainModel && backupModels.length < MAX_BACKUPS && (
          <li className={rowClass}>
            <Button variant="outline" size="xs" disabled={busy} onClick={() => setPicking(chosen.length)}>
              Add a backup
            </Button>
          </li>
        )}
        <li className={rowClass}>
          <div className="min-w-0 flex-1 basis-48">
            <p className="text-sm font-medium text-text-primary">Web search</p>
            <p className="mt-0.5 text-xs text-text-muted">
              Finds more sources for each story. OpenRouter charges about $0.007 per search, also with a free model. Without it, more sessions are skipped.
            </p>
            {searchEnabled && cannotSearch && <p className={warnClass}>None of your models can search the web, so sources come from your feeds only.</p>}
          </div>
          <Button
            variant="outline"
            size="xs"
            disabled={busy}
            role="switch"
            aria-checked={searchEnabled}
            aria-label="Web search"
            onClick={async () => {
              setBusy(true);
              await runAction(setWriterSearch(!searchEnabled), searchEnabled ? "Web search is off" : "Web search is on");
              setBusy(false);
            }}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", searchEnabled ? "bg-emerald-500" : "bg-text-muted")} aria-hidden="true" />
            {searchEnabled ? "On" : "Off"}
          </Button>
        </li>
      </ul>
      <ModelPicker
        open={picking !== null}
        title={picking === 0 ? "Choose the main model" : "Choose a backup model"}
        exclude={chosen.filter((_, i) => i !== picking).map((m) => m.id)}
        onChoose={choose}
        onClose={() => setPicking(null)}
      />
    </Panel>
  );
}
