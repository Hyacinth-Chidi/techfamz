"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getWriterModels } from "@/app/admin/writer-actions";
import { Segmented, adminInputClass } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ModelInfo } from "@/lib/writer/openrouter";

const SHOWN = 60;
/** OpenRouter's prices are per million tokens. A token is about three quarters of a word. */
const TOKENS_PER_WORD = 4 / 3;

function price(model: ModelInfo): string {
  if (model.free) return "Free";
  const words = (perMillionTokens: number) => {
    const usd = perMillionTokens * TOKENS_PER_WORD;
    return `$${usd < 0.1 ? usd.toFixed(3) : usd.toFixed(2)}`;
  };
  return `About ${words(model.inputPerMillion)} to read and ${words(model.outputPerMillion)} to write a million words`;
}

type Props = {
  open: boolean;
  title: string;
  /** Models that are already chosen in another row. */
  exclude: string[];
  onChoose: (model: ModelInfo) => void;
  onClose: () => void;
};

export default function ModelPicker({ open, title, onClose, ...list }: Props) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>These are OpenRouter&apos;s text models. Free ones have a daily limit.</DialogDescription>
        </DialogHeader>
        <ModelList {...list} />
      </DialogContent>
    </Dialog>
  );
}

function ModelList({ exclude, onChoose }: Pick<Props, "exclude" | "onChoose">) {
  const [models, setModels] = useState<ModelInfo[] | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState("");
  const [cost, setCost] = useState<"free" | "paid" | "all">("free");

  useEffect(() => {
    let left = false;
    getWriterModels()
      .catch(() => [])
      .then((list) => !left && setModels(list));
    return () => {
      left = true;
    };
  }, [attempt]);

  if (models === null) return <p className="py-10 text-center text-sm text-text-muted">Loading models…</p>;
  if (models.length === 0) {
    return (
      <div className="space-y-3 py-10 text-center text-sm text-text-muted">
        <p>OpenRouter&apos;s list could not be loaded.</p>
        <Button
          variant="outline"
          size="xs"
          onClick={() => {
            setModels(null);
            setAttempt((n) => n + 1);
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = models.filter(
    (m) => !exclude.includes(m.id) && (cost === "all" || m.free === (cost === "free")) && words.every((w) => `${m.name} ${m.id}`.toLowerCase().includes(w))
  );

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1 basis-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" aria-hidden="true" />
          <input type="search" aria-label="Search models" placeholder="Search by name" className={cn(adminInputClass, "pl-9")} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Segmented
          value={cost}
          onChange={setCost}
          options={[
            { value: "free", label: "Free" },
            { value: "paid", label: "Paid" },
            { value: "all", label: "All" },
          ]}
        />
      </div>
      <ul className="max-h-[50vh] divide-y divide-border-glass overflow-y-auto rounded-md border border-border-glass">
        {matches.slice(0, SHOWN).map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => onChoose(m)}
              className="block w-full px-3 py-2.5 text-left outline-none transition-colors hover:bg-text-primary/[0.04] focus-visible:bg-text-primary/[0.06]"
            >
              <span className="block text-sm font-medium text-text-primary">{m.name}</span>
              <span className="mt-0.5 block text-xs text-text-muted">
                {price(m)}
                {!m.canSearch && <span className="text-amber-600 dark:text-amber-400"> · cannot search the web</span>}
              </span>
            </button>
          </li>
        ))}
        {matches.length === 0 && <li className="px-3 py-8 text-center text-sm text-text-muted">No model matches your search.</li>}
      </ul>
      {matches.length > SHOWN && (
        <p className="text-xs text-text-muted">
          Showing {SHOWN} of {matches.length}. Type part of a name to find the others.
        </p>
      )}
    </div>
  );
}
