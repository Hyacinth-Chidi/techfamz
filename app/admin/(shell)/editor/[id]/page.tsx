"use client";

import { use, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEditor, useEditorState, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapImage from "@tiptap/extension-image";
import TiptapLink from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import YoutubeExtension from "@tiptap/extension-youtube";
import { TableKit } from "@tiptap/extension-table";
import slugify from "slugify";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { CustomButtonExtension } from "@/components/editor/CustomButtonExtension";
import { getPost, getPostCategories, savePost } from "@/app/admin/actions";
import { startHumanize } from "@/app/admin/writer-actions";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  FieldNote,
  FormError,
  Panel,
  StatusBadge,
  adminInputClass,
  adminLabelClass,
  adminTextareaClass,
} from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { EditorHeader, TitleField, editorColumns, unsavedClass } from "@/components/admin/editor/EditorFrame";
import { runAction } from "@/components/admin/run-action";
import { cn } from "@/lib/utils";
import { EditorToolbar } from "./EditorToolbar";
import { CoverImagePanel } from "./CoverImagePanel";
import { HumanizeDialog } from "./HumanizeDialog";
import { PreviewDialog } from "./PreviewDialog";
import { WriterNotesPanel, type WriterNotes } from "./WriterNotesPanel";
import { useLeaveGuard } from "./use-leave-guard";
import { EXCERPT_MAX, EXCERPT_MIN, countWords, readingMinutes } from "./editor-utils";

// Keep in sync with DEFAULT_POST_CATEGORIES in app/admin/actions.ts
const DEFAULT_CATEGORIES = [
  "Tutorial",
  "Tech News",
  "Tech Tips",
  "Opinion",
  "Case Study",
  "Engineering",
  "Daily Courses",
];

type LoadState = "loading" | "ready" | "not-found" | "error";
type SavedPost = { published: boolean; slug: string; updatedAt: Date };
type Humanizing = { attempt: number; html: string; jobId: string | null };

const sideLinkClass = "shrink-0 cursor-pointer text-[0.9375rem] font-[650] text-accent-blue-light hover:underline hover:underline-offset-4 disabled:pointer-events-none disabled:opacity-50";

const toSlug = (value: string) => slugify(value, { lower: true, strict: true });

export default function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const isNew = id === "new";
  const router = useRouter();
  const confirm = useConfirm();
  const humanizeAttempts = useRef(0);

  const [loadState, setLoadState] = useState<LoadState>(isNew ? "ready" : "loading");
  const [saved, setSaved] = useState<SavedPost | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);

  const [isDirty, setIsDirty] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);
  const [saveError, setSaveError] = useState("");
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [writerNotes, setWriterNotes] = useState<{ notes: WriterNotes; now: number } | null>(null);
  const [humanizing, setHumanizing] = useState<Humanizing | null>(null);
  const [preview, setPreview] = useState<{ open: boolean; html: string }>({ open: false, html: "" });

  const editor = useEditor({
    extensions: [
      // Link and Underline are registered below with their own options, so StarterKit
      // must not register second copies (duplicates made links open on click).
      StarterKit.configure({ link: false, underline: false }),
      Underline,
      TiptapLink.extend({
        inclusive: false,
      }).configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-accent-blue-light underline decoration-accent-blue-light/50 underline-offset-2 hover:text-accent-blue transition-colors cursor-pointer",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TextStyle,
      Color,
      CustomButtonExtension,
      YoutubeExtension.configure({
        HTMLAttributes: {
          class: "w-full aspect-video rounded-xl border border-border-glass my-6",
        },
      }),
      TiptapImage.configure({
        HTMLAttributes: {
          class: "rounded-none border border-border-glass max-w-full h-auto my-6",
        },
      }),
      // Without this, pasted tables were flattened into a single paragraph
      TableKit,
    ],
    content: "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose article min-h-[420px] py-7 focus:outline-none",
        "aria-label": "Post content",
      },
    },
    onUpdate: ({ editor: e }) => {
      setIsDirty(true);
      setWordCount(countWords(e.getText()));
    },
  });

  const editorIsEmpty = useEditorState({ editor, selector: ({ editor: e }) => e?.isEmpty ?? true });

  useLeaveGuard(isDirty);

  // Categories: defaults plus every category already used by a post.
  useEffect(() => {
    let cancelled = false;
    getPostCategories()
      .then((loaded) => {
        if (!cancelled && loaded.length > 0) {
          setCategories((prev) => Array.from(new Set([...loaded, ...prev])).sort());
        }
      })
      .catch((err) => console.error("Failed to load categories:", err));
    return () => {
      cancelled = true;
    };
  }, []);

  // Existing post: load it into the form and the editor.
  useEffect(() => {
    if (isNew || !editor) return;
    let cancelled = false;
    getPost(id)
      .then((post) => {
        if (cancelled) return;
        if (!post) {
          setLoadState("not-found");
          return;
        }
        const postCategory = post.category ?? "";
        setTitle(post.title);
        setSlug(post.slug);
        setExcerpt(post.excerpt ?? "");
        setCoverImage(post.coverImage ?? "");
        setCategory(postCategory);
        if (postCategory) {
          setCategories((prev) => (prev.includes(postCategory) ? prev : [...prev, postCategory].sort()));
        }
        setWriterNotes(post.writerRun && { notes: post.writerRun, now: Date.now() });
        setSaved({ published: post.published, slug: post.slug, updatedAt: new Date(post.updatedAt) });
        // emitUpdate: false so loading the post doesn't count as an unsaved change
        editor.commands.setContent(post.content, { emitUpdate: false });
        setWordCount(countWords(editor.getText()));
        setIsDirty(false);
        setLoadState("ready");
      })
      .catch((err) => {
        console.error("Failed to load post:", err);
        if (!cancelled) setLoadState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [editor, id, isNew]);

  const isPublished = saved?.published ?? false;
  const autoSlug = toSlug(title);
  const finalSlug = slug ? toSlug(slug) : autoSlug;
  const slugChangesLiveUrl = Boolean(saved?.published && finalSlug && finalSlug !== saved.slug);
  const excerptLength = excerpt.trim().length;
  const minutes = readingMinutes(wordCount);

  async function handleSave(publish: boolean) {
    if (!editor || saving) return;

    if (!title.trim()) {
      setSaveError("Add a title before saving.");
      document.getElementById("post-title")?.focus();
      return;
    }

    if (!publish && isPublished) {
      const ok = await confirm({
        title: "Unpublish this post?",
        description: "Your changes will be saved and the post will be taken off the blog until you publish it again.",
        confirmLabel: "Unpublish",
      });
      if (!ok) return;
    }

    if (publish && !isPublished && writerNotes && !coverImage) {
      const ok = await confirm({ title: "This post has no cover image. Publish it anyway?", confirmLabel: "Publish anyway" });
      if (!ok) return;
    }

    setSaveError("");
    setSaving(publish ? "publish" : "draft");

    const successMessage = publish
      ? isPublished
        ? "Post updated"
        : "Post published"
      : isPublished
        ? "Post unpublished and saved as a draft"
        : "Draft saved";

    const result = await runAction(
      savePost({
        id,
        title,
        slug,
        content: editor.getHTML(),
        excerpt,
        coverImage,
        category,
        published: publish,
      }).then((res) => {
        // Keep the reason on the page as well as in the toast, so it can be fixed (e.g. a slug clash).
        if (!res.ok) setSaveError(res.error);
        return res;
      }),
      successMessage
    );

    if (!result) {
      setSaving(null);
      return;
    }

    setIsDirty(false);
    // No router.refresh() here: savePost already revalidates /admin/posts, and refreshing while the
    // sidebar's metrics action (fired by runAction) is in flight cancels this navigation.
    router.push("/admin/posts");
  }

  async function generateSummary() {
    if (!editor || generatingSummary) return;

    const text = editor.getText().trim();
    if (text.length < 50) {
      toast.error("Write a few sentences first. The summary is generated from the post content.");
      return;
    }

    setGeneratingSummary(true);
    try {
      const res = await fetch("/api/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text }),
      });
      const data: { summary?: unknown; error?: unknown } = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.summary !== "string") {
        throw new Error(typeof data.error === "string" ? data.error : "Couldn't generate a summary. Please try again.");
      }

      const previous = excerpt;
      setExcerpt(data.summary);
      setIsDirty(true);
      toast.success(
        "Summary generated",
        previous.trim() ? { action: { label: "Undo", onClick: () => setExcerpt(previous) } } : undefined
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't generate a summary. Please try again.");
    } finally {
      setGeneratingSummary(false);
    }
  }

  function addCategory(event: FormEvent) {
    event.preventDefault();
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    const formatted = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    setCategories((prev) => (prev.includes(formatted) ? prev : [...prev, formatted].sort()));
    setCategory(formatted);
    setIsDirty(true);
    setNewCategory("");
    setAddingCategory(false);
  }

  function cancelAddCategory() {
    setNewCategory("");
    setAddingCategory(false);
  }

  async function humanize() {
    if (!editor) return;
    const html = editor.getHTML();
    const attempt = ++humanizeAttempts.current;
    setHumanizing({ attempt, html, jobId: null });
    const started = await runAction(startHumanize(title, html));
    // The window may have been closed, or opened again, in the meantime
    setHumanizing((current) => (current?.attempt !== attempt ? current : started && { ...current, jobId: started.data.id }));
  }

  function applyHumanized(html: string) {
    if (!editor) return;
    editor.commands.setContent(html, { emitUpdate: true });
    setHumanizing(null);
    toast.success("The new version is in the editor. Save the post to keep it.", {
      action: { label: "Undo", onClick: () => editor.commands.undo() },
    });
  }

  function openPreview() {
    if (!editor) return;
    setPreview({ open: true, html: editor.isEmpty ? "" : editor.getHTML() });
  }

  const backLink = (
    <Link href="/admin/posts" className="under">
      Back to posts
    </Link>
  );

  if (loadState === "not-found" || loadState === "error") {
    return (
      <div>
        <EditorHeader heading="Edit post" back={backLink} />
        <EmptyState
          title={loadState === "not-found" ? "Post not found" : "Couldn't load this post"}
          description={
            loadState === "not-found"
              ? "It may have been deleted. Go back to the list to pick another post."
              : "Check your connection and reload the page. If your session expired, sign in again."
          }
          action={
            loadState === "error" && (
              <Button variant="outline" onClick={() => window.location.reload()}>
                Reload
              </Button>
            )
          }
        />
      </div>
    );
  }

  if (loadState === "loading" || !editor) {
    return (
      <div>
        <EditorHeader heading={isNew ? "New post" : "Edit post"} back={backLink} />
        <p className="text-text-muted" role="status">
          Loading the editor…
        </p>
      </div>
    );
  }

  return (
    <div>
      <EditorHeader
        heading={isNew ? "New post" : "Edit post"}
        back={backLink}
        state={
          <>
            {saved && <StatusBadge status={isPublished ? "published" : "draft"} />}
            {isPublished && saved && (
              <a href={`/blog/${saved.slug}`} target="_blank" rel="noopener noreferrer" className="font-[650] text-accent-blue-light hover:underline hover:underline-offset-4">
                View on blog
              </a>
            )}
            {isDirty && <span className={unsavedClass}>Unsaved changes</span>}
          </>
        }
        actions={
          <>
            <Button type="button" variant="outline" onClick={openPreview}>
              Preview
            </Button>
            <Button type="button" variant="outline" onClick={humanize} disabled={editorIsEmpty || humanizing !== null} title="Rewrite this post so it sounds human">
              Humanize
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={saving !== null}
              onClick={() => handleSave(false)}
              title={isPublished ? "Save your changes and take the post off the blog" : undefined}
            >
              {saving === "draft" ? "Saving…" : isPublished ? "Unpublish" : "Save draft"}
            </Button>
            <Button type="button" disabled={saving !== null} onClick={() => handleSave(true)}>
              {saving === "publish" ? "Saving…" : isPublished ? "Update" : "Publish"}
            </Button>
          </>
        }
      />

      {saveError && (
        <FormError onDismiss={() => setSaveError("")} className="mb-8">
          {saveError}
        </FormError>
      )}

      <div className={editorColumns}>
        {/* ─── Main column: title + content ─── */}
        <div className="min-w-0">
          <TitleField
            id="post-title"
            label="Title"
            placeholder="Post title"
            value={title}
            onChange={(value) => {
              setTitle(value);
              setIsDirty(true);
            }}
            onEnter={() => editor.commands.focus("start")}
            className="mb-6"
          />

          <EditorToolbar editor={editor} />

          <div className="relative">
            {editorIsEmpty && (
              <div aria-hidden="true" className="pointer-events-none absolute top-7 left-0 text-[1.0625rem] leading-[1.72] text-text-muted md:text-[1.15625rem]">
                Start writing your post…
              </div>
            )}
            <EditorContent editor={editor} />
          </div>

          <p className="flex flex-wrap gap-x-5 border-t border-border-glass pt-3 text-sm text-text-muted tabular-nums">
            <span>
              {wordCount.toLocaleString("en-US")} {wordCount === 1 ? "word" : "words"}
            </span>
            <span>{minutes} min read</span>
          </p>
        </div>

        {/* ─── Side column: settings ─── */}
        <div className="grid min-w-0 gap-y-11">
          {writerNotes && !isPublished && <WriterNotesPanel notes={writerNotes.notes} now={writerNotes.now} />}

          <CoverImagePanel
            value={coverImage}
            onChange={(url) => {
              setCoverImage(url);
              setIsDirty(true);
            }}
          />

          <Panel title="Summary" description="Shown under the title, in search results and when the post is shared.">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="post-excerpt" className={adminLabelClass}>
                Excerpt
              </label>
              <button type="button" onClick={generateSummary} disabled={generatingSummary} className={sideLinkClass}>
                {generatingSummary ? "Writing it…" : "Write it with AI"}
              </button>
            </div>
            <textarea
              id="post-excerpt"
              value={excerpt}
              onChange={(e) => {
                setExcerpt(e.target.value);
                setIsDirty(true);
              }}
              rows={5}
              placeholder="One or two sentences that tell readers what they will learn."
              aria-describedby="post-excerpt-hint"
              className={cn(adminTextareaClass, "min-h-32 resize-y")}
            />
            <FieldNote id="post-excerpt-hint" tone={excerptLength > EXCERPT_MAX ? "warn" : undefined} className="tabular-nums">
              {excerptLength === 0
                ? `Aim for ${EXCERPT_MIN}–${EXCERPT_MAX} characters.`
                : excerptLength < EXCERPT_MIN
                  ? `${excerptLength} characters. A little short; aim for ${EXCERPT_MIN}–${EXCERPT_MAX}.`
                  : excerptLength <= EXCERPT_MAX
                    ? `${excerptLength} characters. Good length.`
                    : `${excerptLength} characters. Search results may cut it off after ${EXCERPT_MAX}.`}
            </FieldNote>
          </Panel>

          <Panel title="Post settings" bodyClassName="space-y-6">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={addingCategory ? "post-new-category" : "post-category"} className={adminLabelClass}>
                  {addingCategory ? "New category" : "Category"}
                </label>
                {!addingCategory && (
                  <button type="button" onClick={() => setAddingCategory(true)} className={sideLinkClass}>
                    New category
                  </button>
                )}
              </div>
              {addingCategory ? (
                <form onSubmit={addCategory}>
                  <input
                    id="post-new-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") cancelAddCategory();
                    }}
                    placeholder="e.g. AI & ML"
                    autoFocus
                    autoComplete="off"
                    className={adminInputClass}
                  />
                  <div className="mt-2 flex gap-x-6">
                    <Button type="submit" variant="outline" size="sm" disabled={!newCategory.trim()}>
                      Add category
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={cancelAddCategory}>
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : (
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setIsDirty(true);
                  }}
                  className={adminInputClass}
                >
                  <option value="">No category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label htmlFor="post-slug" className={adminLabelClass}>
                URL slug
              </label>
              <div className="flex h-11 items-center border-[1.5px] border-border-glass-hover bg-bg-card transition-colors hover:border-text-secondary has-[:focus-visible]:border-brand has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-(--focus)">
                <span className="pl-3.5 text-text-muted select-none">/blog/</span>
                <input
                  id="post-slug"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder={autoSlug || "post-url"}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-describedby="post-slug-hint"
                  className="h-full min-w-0 flex-1 bg-transparent pr-3.5 text-base text-text-primary placeholder:text-text-muted focus-visible:outline-none"
                />
              </div>
              <FieldNote id="post-slug-hint">
                {slug ? <span className="wrap-break-word">Saved as /blog/{finalSlug || "…"}</span> : "Leave empty to build it from the title."}
              </FieldNote>
              {slugChangesLiveUrl && (
                <FieldNote tone="warn">This post is live. Changing the slug changes its URL, and existing links to it will stop working.</FieldNote>
              )}
            </div>

            <p className="text-sm text-text-muted">
              {isPublished ? "This post is on the blog." : "Only admins can see drafts."}
              {saved && ` Last saved ${formatDistanceToNow(saved.updatedAt, { addSuffix: true })}.`}
            </p>
          </Panel>
        </div>
      </div>

      {humanizing && (
        <HumanizeDialog
          key={humanizing.attempt}
          jobId={humanizing.jobId}
          oldHtml={humanizing.html}
          onUse={applyHumanized}
          onRetry={humanize}
          onClose={() => setHumanizing(null)}
        />
      )}

      <PreviewDialog
        open={preview.open}
        onOpenChange={(open) => setPreview((prev) => ({ ...prev, open }))}
        html={preview.html}
        title={title}
        excerpt={excerpt}
        category={category}
        coverImage={coverImage}
        minutes={minutes}
      />
    </div>
  );
}
