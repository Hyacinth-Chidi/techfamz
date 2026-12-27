"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { toggleCommentVisibility, deleteComment } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  Panel,
  StatusBadge,
  EmptyState,
  FilterBar,
  ListCount,
  SearchField,
  Segmented,
} from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { cn } from "@/lib/utils";

interface CommentWithPost {
  id: string;
  content: string;
  name: string | null;
  email: string | null;
  isHidden: boolean;
  createdAt: Date;
  post: {
    title: string;
    slug: string;
  };
}

type StatusFilter = "all" | "visible" | "hidden";

const newestFirst = (a: { createdAt: Date }, b: { createdAt: Date }) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function withId(set: ReadonlySet<string>, id: string, present: boolean): ReadonlySet<string> {
  const next = new Set(set);
  if (present) next.add(id);
  else next.delete(id);
  return next;
}

const noopSubscribe = () => () => {};

/** False during the server render and hydration, true afterwards (for browser-timezone dates). */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

export default function CommentsClient({
  initialComments,
}: {
  initialComments: CommentWithPost[];
}) {
  const confirm = useConfirm();
  const isClient = useIsClient();

  // Local copy for optimistic updates. When a server action revalidates this page,
  // fresh server data arrives as new props and replaces the local copy.
  const [comments, setComments] = useState(initialComments);
  const [serverComments, setServerComments] = useState(initialComments);
  if (initialComments !== serverComments) {
    setServerComments(initialComments);
    setComments(initialComments);
  }
  const [busyIds, setBusyIds] = useState<ReadonlySet<string>>(new Set());

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");

  const hiddenCount = useMemo(() => comments.filter((c) => c.isHidden).length, [comments]);
  const visibleCount = comments.length - hiddenCount;

  const filteredComments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return comments.filter((c) => {
      const matchesSearch =
        !q ||
        (c.name?.toLowerCase().includes(q) ?? false) ||
        (c.email?.toLowerCase().includes(q) ?? false) ||
        c.content.toLowerCase().includes(q) ||
        c.post.title.toLowerCase().includes(q);
      const matchesStatus = status === "all" || (status === "hidden" ? c.isHidden : !c.isHidden);
      return matchesSearch && matchesStatus;
    });
  }, [comments, search, status]);

  const filtersActive = search.trim() !== "" || status !== "all";

  function clearFilters() {
    setSearch("");
    setStatus("all");
  }

  async function handleToggle(comment: CommentWithPost) {
    const wasHidden = comment.isHidden;
    setBusyIds((s) => withId(s, comment.id, true));
    setComments((prev) => prev.map((c) => (c.id === comment.id ? { ...c, isHidden: !wasHidden } : c)));

    const result = await runAction(
      toggleCommentVisibility(comment.id, wasHidden),
      wasHidden ? "Comment is visible on the blog again" : "Comment hidden from the blog"
    );
    if (!result) {
      setComments((prev) => prev.map((c) => (c.id === comment.id ? { ...c, isHidden: wasHidden } : c)));
    }
    setBusyIds((s) => withId(s, comment.id, false));
  }

  async function handleDelete(comment: CommentWithPost) {
    const ok = await confirm({
      title: "Delete this comment?",
      description: `The comment by ${comment.name || "Anonymous"} on “${comment.post.title}” will be permanently deleted. This cannot be undone.${
        comment.isHidden ? "" : " To keep it but remove it from the blog, hide it instead."
      }`,
      confirmLabel: "Delete comment",
      destructive: true,
    });
    if (!ok) return;

    setComments((prev) => prev.filter((c) => c.id !== comment.id));
    const result = await runAction(deleteComment(comment.id), "Comment deleted");
    if (!result) {
      setComments((prev) =>
        prev.some((c) => c.id === comment.id) ? prev : [...prev, comment].sort(newestFirst)
      );
    }
  }

  return (
    <div>
      <PageHeader
        title="Comments"
        description="Review reader comments on blog posts. Hidden comments are kept but don't appear on the blog."
      />

      {comments.length > 0 && (
        <FilterBar>
          <SearchField value={search} onChange={setSearch} placeholder="Name, email, comment or post" label="Search comments" />

            <Segmented
              value={status}
              onChange={setStatus}
              options={[
                { value: "all", label: `All (${comments.length})` },
                { value: "visible", label: `Visible (${visibleCount})` },
                { value: "hidden", label: `Hidden (${hiddenCount})` },
              ]}
            />
            {filtersActive && (
              <Button variant="link" onClick={clearFilters}>
                Clear
              </Button>
            )}
        </FilterBar>
      )}

      <Panel>
        {comments.length === 0 ? (
          <EmptyState
            title="No comments yet"
            description="Comments readers leave on blog posts will appear here for review."
          />
        ) : filteredComments.length === 0 ? (
          <EmptyState
            title="No comments match these filters"
            description="Try another search term or status."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <ul className="rows">
              {filteredComments.map((comment) => {
                const busy = busyIds.has(comment.id);
                const created = new Date(comment.createdAt);
                return (
                  <li
                    key={comment.id}
                    className="py-[18px]"
                  >
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                        <span className="font-[650] text-text-primary">
                          {comment.name || "Anonymous"}
                        </span>
                        {comment.email && (
                          <span className="text-sm break-all text-text-muted">{comment.email}</span>
                        )}
                        <time
                          dateTime={created.toISOString()}
                          title={isClient ? format(created, "MMM d, yyyy 'at' h:mm a") : undefined}
                          className="text-sm text-text-muted"
                          suppressHydrationWarning
                        >
                          {formatDistanceToNow(created, { addSuffix: true })}
                        </time>
                        <StatusBadge status={comment.isHidden ? "hidden" : "visible"} />
                      </div>

                      <p
                        className={cn(
                          "mt-1.5 max-w-[70ch] wrap-break-word whitespace-pre-wrap",
                          comment.isHidden ? "text-text-muted" : "text-text-secondary"
                        )}
                      >
                        {comment.content}
                      </p>

                      <a
                        href={`/blog/${comment.post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open the post in a new tab"
                        className="mt-1.5 flex w-fit max-w-full gap-1 text-sm text-text-muted underline-offset-4 hover:text-text-primary hover:underline"
                      >
                        <span className="shrink-0">On</span>
                        <span className="truncate">{comment.post.title}</span>
                      </a>

                    <div className="mt-1 flex items-center gap-5">
                      <Button
                        variant="link"
                        size="xs"
                        disabled={busy}
                        onClick={() => handleToggle(comment)}
                        title={comment.isHidden ? "Show this comment on the blog" : "Hide this comment on the blog"}
                      >
                        {comment.isHidden ? "Show" : "Hide"}
                      </Button>
                      <Button
                        variant="link"
                        size="xs"
                        disabled={busy}
                        onClick={() => handleDelete(comment)}
                        aria-label={`Delete comment by ${comment.name || "Anonymous"}`}
                        title="Delete comment permanently"
                        className="text-danger"
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <ListCount>
              {filteredComments.length === comments.length
                ? plural(comments.length, "comment")
                : `Showing ${filteredComments.length} of ${plural(comments.length, "comment")}`}
            </ListCount>
          </>
        )}
      </Panel>
    </div>
  );
}
