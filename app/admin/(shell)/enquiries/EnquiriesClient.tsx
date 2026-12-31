"use client";

import { useMemo, useRef, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { deleteEnquiry, saveEnquiryNote, setEnquiryStatus } from "@/app/admin/enquiry-actions";
import { adminLabelClass, adminTextareaClass, EmptyState, FilterBar, PageHeader, Pager, SearchField, Segmented } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { Button } from "@/components/ui/button";
import { replyLink, type EnquiryStatus } from "@/lib/catalog/enquiry";
import { pageOf } from "@/lib/paging";
import { cn } from "@/lib/utils";

type Enquiry = { id: string; name: string; contact: string; service: string; message: string; budget: string; status: string; note: string; createdAt: Date };
type Filter = "all" | EnquiryStatus;

const PER_PAGE = 20;
const WORDS: Record<string, string> = { new: "New", replied: "Replied", closed: "Closed" };
const ago = (date: Date) => formatDistanceToNow(new Date(date), { addSuffix: true });

export default function EnquiriesClient({ enquiries, openId }: { enquiries: Enquiry[]; openId: string | null }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  // On a phone the list and one enquiry take turns, so there "nothing chosen" is a state of its own
  const [chosen, setChosen] = useState<string | null>(openId);
  const detail = useRef<HTMLDivElement>(null);

  const count = (status: EnquiryStatus) => enquiries.filter((e) => e.status === status).length;
  const found = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => (filter === "all" || e.status === filter) && (!q || [e.name, e.contact, e.service, e.message, e.note].some((text) => text.toLowerCase().includes(q))));
  }, [enquiries, search, filter]);

  const shown = pageOf(found, page, PER_PAGE);
  // The chosen one stays open when its new status takes it out of the list
  const open = enquiries.find((e) => e.id === chosen) ?? shown.items[0] ?? null;

  function choose(id: string) {
    setChosen(id);
    // After the change, so the part exists on a phone too
    requestAnimationFrame(() => detail.current?.focus());
  }

  function clear() {
    setSearch("");
    setFilter("all");
    setPage(1);
  }

  if (enquiries.length === 0) {
    return (
      <>
        <PageHeader title="Enquiries" description="What clients send with the form on your site." />
        <EmptyState
          title="No enquiries yet"
          description="When somebody fills in the form on Start a project, it appears here and you get an email."
          action={
            <Button asChild variant="outline">
              <a href="/contact" target="_blank" rel="noopener noreferrer">
                Open the form
              </a>
            </Button>
          }
        />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Enquiries" description="What clients send with the form on your site." />
      <div className={cn(chosen && "max-lg:hidden")}>
        <FilterBar>
          <SearchField
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Name, contact or words"
            label="Search enquiries"
          />
          <Segmented
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setPage(1);
            }}
            options={[
              { value: "all", label: `All (${enquiries.length})` },
              { value: "new", label: `New (${count("new")})` },
              { value: "replied", label: `Replied (${count("replied")})` },
              { value: "closed", label: `Closed (${count("closed")})` },
            ]}
          />
        </FilterBar>
      </div>

      <div className="grid items-start gap-11 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className={cn("min-w-0", chosen && "max-lg:hidden")}>
          {shown.items.length === 0 ? (
            <EmptyState
              title="No enquiries match"
              description="Try another word or another status."
              action={
                <Button variant="outline" onClick={clear}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <>
              <ul className="rows">
                {shown.items.map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => choose(e.id)}
                      aria-current={open?.id === e.id ? "true" : undefined}
                      className="block w-full cursor-pointer py-3.5 text-left focus-visible:-outline-offset-2 lg:px-4 lg:aria-[current]:bg-bg-secondary"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="min-w-0 truncate font-[650] text-text-primary">{e.name}</span>
                        <Status status={e.status} />
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-text-muted">{e.service || "No service chosen"}</span>
                      <span className="block text-sm text-text-muted" suppressHydrationWarning>
                        {ago(e.createdAt)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <Pager page={shown} unit={shown.total === 1 ? "enquiry" : "enquiries"} onChange={setPage} />
            </>
          )}
        </div>

        {open && (
          <div ref={detail} tabIndex={-1} className={cn("min-w-0 outline-none!", !chosen && "max-lg:hidden")}>
            <Button variant="outline" className="mb-6 lg:hidden" onClick={() => setChosen(null)}>
              All enquiries
            </Button>
            {/* A key, so the note of one enquiry never shows under another */}
            <Detail key={open.id} enquiry={open} onDeleted={() => setChosen(null)} />
          </div>
        )}
      </div>
    </>
  );
}

function Status({ status }: { status: string }) {
  return <span className={cn("shrink-0 text-sm whitespace-nowrap", status === "new" ? "tag bg-brand text-white" : "text-text-muted")}>{WORDS[status] ?? status}</span>;
}

function Detail({ enquiry, onDeleted }: { enquiry: Enquiry; onDeleted: () => void }) {
  const confirm = useConfirm();
  const [note, setNote] = useState(enquiry.note);
  const [saved, setSaved] = useState(enquiry.note);
  const [busy, setBusy] = useState(false);
  const reply = replyLink(enquiry.contact, enquiry.service);

  async function run<T>(work: Promise<T>): Promise<T> {
    setBusy(true);
    try {
      return await work;
    } finally {
      setBusy(false);
    }
  }

  const setStatus = (status: EnquiryStatus, words: string) => run(runAction(setEnquiryStatus(enquiry.id, status), words));

  async function keepNote() {
    if (await run(runAction(saveEnquiryNote(enquiry.id, note), "Note saved"))) setSaved(note);
  }

  async function remove() {
    const ok = await confirm({
      title: "Delete this enquiry?",
      description: `Everything ${enquiry.name} sent and your note are deleted for good. To keep it out of the way, close it instead.`,
      confirmLabel: "Delete enquiry",
      destructive: true,
    });
    if (ok && (await run(runAction(deleteEnquiry(enquiry.id), "Enquiry deleted")))) onDeleted();
  }

  const facts = [
    ["Service", enquiry.service || "Not chosen"],
    ["Budget", enquiry.budget || "Not given"],
    ["Contact", enquiry.contact],
    ["Sent", new Date(enquiry.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })],
  ];

  return (
    <article aria-labelledby="enquiry-name">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="enquiry-name" className="display display-3 min-w-0 break-words">
          {enquiry.name}
        </h2>
        <Status status={enquiry.status} />
      </div>
      <dl className="rows my-6">
        {facts.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 py-2.5">
            <dt className="text-text-muted">{label}</dt>
            <dd className="break-words text-text-primary" suppressHydrationWarning>
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="max-w-[65ch] text-[1.0625rem] leading-relaxed break-words whitespace-pre-wrap text-text-primary">{enquiry.message}</p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <Button asChild>
          <a href={reply.href} {...(reply.href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}>
            {reply.label}
          </a>
        </Button>
        {enquiry.status === "new" ? (
          <Button variant="outline" disabled={busy} onClick={() => setStatus("replied", "Marked as replied")}>
            Mark as replied
          </Button>
        ) : (
          <Button variant="outline" disabled={busy} onClick={() => setStatus("new", "Marked as new")}>
            Mark as new
          </Button>
        )}
        {enquiry.status !== "closed" && (
          <Button variant="outline" disabled={busy} onClick={() => setStatus("closed", "Enquiry closed")}>
            Close
          </Button>
        )}
        <Button variant="link" className="text-danger" disabled={busy} onClick={remove}>
          Delete
        </Button>
      </div>

      <div className="mt-10 max-w-[65ch]">
        <label htmlFor="enquiry-note" className={adminLabelClass}>
          Note for yourself
        </label>
        <textarea id="enquiry-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Only you can see this" rows={4} className={adminTextareaClass} />
        {note.trim() !== saved.trim() && (
          <Button className="mt-3" size="sm" variant="ink" disabled={busy} onClick={keepNote}>
            Save note
          </Button>
        )}
      </div>
    </article>
  );
}
