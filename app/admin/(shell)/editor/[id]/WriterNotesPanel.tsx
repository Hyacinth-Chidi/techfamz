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
    <Panel title="Written by the AI writer" description="Read it before you publish it." bodyClassName="space-y-6">
      {notes.warnings.length > 0 && (
        <div className="bg-bg-secondary px-5 py-4">
          <h3 className="text-base font-[650] text-warn">{plural(notes.warnings.length, "thing")} to check</h3>
          <ul className="mt-2 space-y-2.5 text-[0.9375rem] leading-normal">
            {notes.warnings.map((warning) => (
              <li key={warning} className="wrap-break-word">
                {warning}
              </li>
            ))}
          </ul>
        </div>
      )}

      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[0.9375rem]">
        {facts.map((f) => (
          <div key={f.label} className="contents">
            <dt className="text-text-muted">{f.label}</dt>
            <dd className="text-text-primary">{f.value}</dd>
          </div>
        ))}
      </dl>

      {sources.length > 0 && (
        <div>
          <h3 className="mb-2 text-base">Sources</h3>
          <ul className="rows">
            {sources.map((source) => (
              <li key={source.url} className="py-2.5">
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="group block text-[0.9375rem] leading-snug text-text-primary">
                  <span className="title-link line-clamp-2">{source.title || source.site}</span>
                  <span className="mt-0.5 block text-sm text-text-muted">{source.site}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}
