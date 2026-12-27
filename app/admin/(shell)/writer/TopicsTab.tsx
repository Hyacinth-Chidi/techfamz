"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import {
  addWriterSource,
  checkWriterSource,
  deleteWriterSource,
  deleteWriterTopic,
  saveWriterTopic,
  setWriterSourceEnabled,
  setWriterTopicEnabled,
} from "@/app/admin/writer-actions";
import { EmptyState, FieldNote, adminInputClass, adminLabelClass, adminTextareaClass } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { plural } from "./format";
import OnOff from "./OnOff";
import type { WriterDetails } from "./WriterClient";

type Topic = WriterDetails["topics"][number];
type Source = Topic["sources"][number];

/** A feed that failed this often in a row is marked as broken. */
const BROKEN_AFTER = 3;
const siteName = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function sourceState(s: Source): { text: string; problem?: boolean; detail?: string } {
  if (!s.enabled) return { text: "Switched off" };
  if (s.failures >= BROKEN_AFTER) return { text: `Failed ${s.failures} times in a row`, problem: true, detail: s.lastError ?? undefined };
  if (s.failures > 0) return { text: "Last try failed", problem: true, detail: s.lastError ?? undefined };
  return { text: s.read ? "Working" : "Not read yet" };
}

export default function TopicsTab({ topics, categories }: { topics: Topic[]; categories: string[] }) {
  const confirm = useConfirm();
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Topic | "new" | null>(null);
  const [addingTo, setAddingTo] = useState<Topic | null>(null);

  async function act(action: Parameters<typeof runAction>[0], message?: string) {
    setBusy(true);
    await runAction(action, message);
    setBusy(false);
  }

  async function removeTopic(topic: Topic) {
    const yes = await confirm({
      title: `Delete the topic "${topic.name}"?`,
      description: `Its ${plural(topic.sources.length, "feed")} and collected headlines are deleted too. Your posts stay.`,
      confirmLabel: "Delete",
      destructive: true,
    });
    if (yes) await act(deleteWriterTopic(topic.id), "Topic deleted");
  }

  async function removeSource(source: Source) {
    const yes = await confirm({ title: `Remove the feed "${source.name}"?`, description: "The writer will stop reading it.", confirmLabel: "Remove", destructive: true });
    if (yes) await act(deleteWriterSource(source.id), "Feed removed");
  }

  return (
    <div className="space-y-14">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <p className="max-w-[65ch] text-text-muted">
          The writer picks technology stories from these feeds. From websites that report on everything, such as Channels TV, it only uses headlines about technology. It confirms each one with another feed, or with the original source that the article links to. It only opens pages that the website allows.
        </p>
        <Button variant="outline" onClick={() => setEditing("new")}>
          Add a topic
        </Button>
      </div>

      {topics.length === 0 && (
        <EmptyState title="No topics" description="Add a topic and its feeds, so the writer has news to choose from." />
      )}

      {topics.map((topic) => (
        <section key={topic.id} aria-label={topic.name}>
          <div className="mb-3.5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="text-xl font-mid">{topic.name}</h2>
              <p className="mt-0.5 text-[0.9375rem] text-text-muted">
                Posts to {topic.postCategory}, {topic.searchSites.length > 0 ? `searches ${plural(topic.searchSites.length, "site")}` : "searches the whole web"}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <OnOff on={topic.enabled} label={`Write about ${topic.name}`} disabled={busy} onClick={() => act(setWriterTopicEnabled(topic.id, !topic.enabled))} />
              <Button variant="ghost" size="icon-xs" className="ml-3" onClick={() => setEditing(topic)} aria-label={`Edit ${topic.name}`} title="Edit">
                <Pencil size={16} />
              </Button>
              <Button variant="ghost" size="icon-xs" disabled={busy} onClick={() => removeTopic(topic)} aria-label={`Delete ${topic.name}`} title="Delete">
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
          <ul className="rows">
            {topic.sources.map((source) => {
              const state = sourceState(source);
              return (
                <li key={source.id} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-2.5">
                  <div className="min-w-0 flex-1 basis-56">
                    <p className="truncate text-text-muted">
                      <span className="mr-2 font-[650] text-text-primary">{source.name}</span> {siteName(source.feedUrl)}
                    </p>
                    {state.detail && <p className="text-sm wrap-break-word text-text-muted">{state.detail}</p>}
                  </div>
                  <span className={cn("text-[0.9375rem]", state.problem ? "font-[650] text-warn" : "text-text-muted")}>{state.text}</span>
                  <div className="flex items-center gap-1">
                    <OnOff on={source.enabled} label={`Read ${source.name}`} disabled={busy} onClick={() => act(setWriterSourceEnabled(source.id, !source.enabled))} />
                    <Button variant="ghost" size="icon-xs" className="ml-3" disabled={busy} onClick={() => removeSource(source)} aria-label={`Remove ${source.name}`} title="Remove">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
          <Button variant="outline" className="mt-3" onClick={() => setAddingTo(topic)} aria-label={`Add a feed to ${topic.name}`}>
            Add a feed
          </Button>
        </section>
      ))}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing === "new" ? "Add a topic" : "Edit topic"}</DialogTitle>
            <DialogDescription>Each article belongs to one topic and goes to its blog category.</DialogDescription>
          </DialogHeader>
          {editing && <TopicForm topic={editing === "new" ? null : editing} categories={categories} onDone={() => setEditing(null)} />}
        </DialogContent>
      </Dialog>

      <Dialog open={addingTo !== null} onOpenChange={(open) => !open && setAddingTo(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a feed to {addingTo?.name}</DialogTitle>
            <DialogDescription>Paste the address of the website&apos;s RSS feed. It is tested before it is added.</DialogDescription>
          </DialogHeader>
          {addingTo && <SourceForm topicId={addingTo.id} onDone={() => setAddingTo(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** What a website says against AI or scraping, in its own words. */
function SiteRules({ rules }: { rules: { site: string; lines: string[] }[] }) {
  return (
    <div role="alert" className="max-h-64 space-y-3 overflow-y-auto border-[1.5px] border-warn px-4 py-3 text-sm">
      <p className="text-base font-[650] text-warn">This website has rules against AI use</p>
      {rules.map(({ site, lines }) => (
        <div key={site}>
          <p className="font-[650] text-text-primary">{site}</p>
          <ul className="mt-1 space-y-1">
            {lines.map((line) => (
              <li key={line} className="wrap-break-word">
                {line}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p>Using it anyway goes against the site&apos;s wishes. It could complain or block you.</p>
    </div>
  );
}

function TopicForm({ topic, categories, onDone }: { topic: Topic | null; categories: string[]; onDone: () => void }) {
  const [name, setName] = useState(topic?.name ?? "");
  const [postCategory, setPostCategory] = useState(topic?.postCategory ?? "");
  const [searchSites, setSearchSites] = useState(topic?.searchSites.join("\n") ?? "");
  const [rules, setRules] = useState<{ site: string; lines: string[] }[]>([]);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const result = await runAction(saveWriterTopic({ id: topic?.id ?? null, name, postCategory, searchSites }, rules.length > 0));
    setSaving(false);
    if (!result) return;
    if (result.data.rules.length > 0) setRules(result.data.rules);
    else onDone();
  }

  return (
    <form onSubmit={submit} className="min-w-0 space-y-5">
      <div>
        <label htmlFor="topic-name" className={adminLabelClass}>
          Name
        </label>
        <input id="topic-name" className={adminInputClass} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
      </div>
      <div>
        <label htmlFor="topic-category" className={adminLabelClass}>
          Blog category
        </label>
        <input id="topic-category" list="topic-categories" className={adminInputClass} value={postCategory} onChange={(e) => setPostCategory(e.target.value)} maxLength={60} required />
        <datalist id="topic-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>
      <div>
        <label htmlFor="topic-sites" className={adminLabelClass}>
          Search sites, one per line
        </label>
        <textarea
          id="topic-sites"
          className={adminTextareaClass}
          rows={5}
          placeholder={"techcabal.com\nblog.google"}
          value={searchSites}
          onChange={(e) => {
            setSearchSites(e.target.value);
            setRules([]);
          }}
        />
        <FieldNote>Web search stays on these sites. Leave it empty to search the whole web.</FieldNote>
      </div>
      {rules.length > 0 && <SiteRules rules={rules} />}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Checking the sites…" : rules.length > 0 ? "Save anyway" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function SourceForm({ topicId, onDone }: { topicId: string; onDone: () => void }) {
  const [feedUrl, setFeedUrl] = useState("");
  const [name, setName] = useState("");
  const [checked, setChecked] = useState<{ rules: string[]; lastDay: number; newest: string | null } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    if (!checked) {
      const result = await runAction(checkWriterSource(feedUrl));
      if (result) setChecked(result.data);
    } else if (await runAction(addWriterSource({ topicId, name, feedUrl }, checked.rules.length > 0), "Feed added")) {
      onDone();
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="min-w-0 space-y-5">
      <div>
        <label htmlFor="feed-url" className={adminLabelClass}>
          Feed address
        </label>
        <input
          id="feed-url"
          className={adminInputClass}
          placeholder="https://techcabal.com/feed/"
          value={feedUrl}
          onChange={(e) => {
            setFeedUrl(e.target.value);
            setChecked(null);
          }}
          required
        />
      </div>
      <div>
        <label htmlFor="feed-name" className={adminLabelClass}>
          Name
        </label>
        <input id="feed-name" className={adminInputClass} placeholder="TechCabal" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
      </div>
      {checked && (
        <p role="status">
          The feed works. It had {checked.lastDay === 1 ? "1 story" : `${checked.lastDay} stories`} in the last 24 hours.
          {checked.newest && <span className="mt-0.5 block text-sm text-text-muted">Newest: {checked.newest}</span>}
        </p>
      )}
      {checked && checked.rules.length > 0 && <SiteRules rules={[{ site: feedUrl, lines: checked.rules }]} />}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={busy}>
          {!checked ? (busy ? "Testing the feed…" : "Test the feed") : checked.rules.length > 0 ? "Add anyway" : "Add feed"}
        </Button>
      </DialogFooter>
    </form>
  );
}
