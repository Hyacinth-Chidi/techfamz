"use client";

import { useEffect, useState } from "react";
import { getWriterModels } from "@/app/admin/writer-actions";
import { SearchField, Segmented } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

  if (models === null) return <p className="py-8 text-text-muted">Loading models…</p>;
  if (models.length === 0) {
    return (
      <div className="space-y-2 py-6">
        <p>OpenRouter&apos;s list could not be loaded.</p>
        <Button
          variant="outline"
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
    <div className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <SearchField label="Search models" placeholder="Search by name" value={search} onChange={setSearch} />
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
      <ul className="rows max-h-[46vh] overflow-y-auto">
        {matches.slice(0, SHOWN).map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => onChoose(m)}
              className="group block w-full cursor-pointer px-1 py-3 text-left transition-colors hover:bg-bg-secondary focus-visible:outline-offset-[-3px]"
            >
              <span className="block font-[650] text-text-primary">{m.name}</span>
              <span className="mt-0.5 flex flex-wrap gap-x-4 text-sm text-text-muted">
                <span>{price(m)}</span>
                {!m.canSearch && <span className="text-warn">Cannot search the web</span>}
              </span>
            </button>
          </li>
        ))}
        {matches.length === 0 && <li className="px-1 py-6 text-text-muted">No model matches your search.</li>}
      </ul>
      {matches.length > SHOWN && (
        <p className="text-sm text-text-muted">
          Showing {SHOWN} of {matches.length}. Type part of a name to find the others.
        </p>
      )}
    </div>
  );
}
