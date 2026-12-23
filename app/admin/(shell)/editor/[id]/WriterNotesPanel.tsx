import { ExternalLink } from "lucide-react";
import type { getPost } from "@/app/admin/actions";
import { Panel } from "@/components/admin/AdminUI";
import { newsAge, plural } from "../../writer/format";

export type WriterNotes = NonNullable<NonNullable<Awaited<ReturnType<typeof getPost>>>["writerRun"]>;

type NoteSource = { url: string; site: string; title: string };

const VOICES: Record<string, string> = {
  friend: "Friend who explains the news",
  reporter: "Straight reporter",
};

/** What the AI writer wants the owner to know before publishing its draft. */
export function WriterNotesPanel({ notes, now }: { notes: WriterNotes; now: number }) {
  const sources = notes.sources as NoteSource[];
  const age = notes.storyAt && newsAge(Math.max(0, Math.round((now - new Date(notes.storyAt).getTime()) / 3_600_000)));
  const facts = [
    { label: "Topic", value: notes.topicName },
    { label: "News", value: age && age.replace(/^news is /, "") },
    { label: "Voice", value: notes.voice && (VOICES[notes.voice] ?? notes.voice) },
  ].filter((f) => f.value);

  return (
    <Panel title="Written by the AI writer" description="Read it before you publish it." bodyClassName="space-y-4 p-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        {facts.map((f) => (
          <div key={f.label} className="contents">
            <dt className="text-text-muted">{f.label}</dt>
            <dd className="text-text-primary">{f.value}</dd>
          </div>
        ))}
      </dl>

      {notes.warnings.length > 0 && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/6 px-3 py-2.5">
          <h3 className="text-xs font-semibold text-amber-700 dark:text-amber-300">{plural(notes.warnings.length, "thing")} to check</h3>
          <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-text-secondary marker:text-amber-500">
            {notes.warnings.map((warning) => (
              <li key={warning} className="wrap-break-word">
                {warning}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sources.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-text-secondary">Sources</h3>
          <ul className="mt-1.5 space-y-2">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="group block text-sm text-text-primary hover:text-accent-blue-light">
                  <span className="line-clamp-2">{source.title || source.site}</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-text-muted">
                    {source.site}
                    <ExternalLink size={11} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}
