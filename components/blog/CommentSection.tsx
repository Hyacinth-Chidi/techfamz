"use client";

import { useState, useEffect, useCallback } from "react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

interface Comment {
  id: string;
  content: string;
  name: string | null;
  createdAt: string;
}

export default function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  const [content, setContent] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?postId=${postId}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setSubmitting(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, name, email, postId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to post comment");
      }

      const newComment = await res.json();
      setComments((prev) => [newComment, ...prev]);
      setContent("");
      setName("");
      setEmail("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-14 border-t border-border-glass pt-10">
      <h2 className="display display-3 mb-6">
        Comments
        {comments.length > 0 && <span className="ml-2.5 text-lg font-semibold text-text-muted [font-stretch:100%]">({comments.length})</span>}
      </h2>

      <form onSubmit={handleSubmit} className="mb-10 grid gap-3">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts..."
          aria-label="Your comment"
          className="min-h-[130px]"
          required
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            aria-label="Name"
            autoComplete="name"
            required
          />
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (will not be published)"
            aria-label="Email (will not be published)"
            autoComplete="email"
            required
          />
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-sm text-text-muted">{name.trim() ? `Posting as ${name.trim()}` : "Posting anonymously"}</p>
          <Button type="submit" disabled={submitting || !content.trim()}>
            {submitting ? "Posting..." : "Post Comment"}
          </Button>
        </div>
        <div aria-live="polite" className="text-[0.96875rem] font-semibold empty:hidden">
          {error && <p className="text-danger">{error}</p>}
          {success && <p className="text-accent-blue-light">Comment posted successfully!</p>}
        </div>
      </form>

      {loading ? (
        <div className="rows" aria-hidden="true">
          {[1, 2, 3].map((i) => (
            <div key={i} className="py-5">
              <Skeleton className="mb-3 h-4 w-36" />
              <Skeleton className="mb-2 h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="border-t border-border-glass pt-6 text-text-muted">No comments yet. Be the first to share your thoughts!</p>
      ) : (
        <div className="rows">
          {comments.map((comment) => (
            <div key={comment.id} className="py-5">
              <p className="mb-1.5 flex flex-wrap items-baseline gap-x-3">
                <span className="min-w-0 font-bold break-words text-text-primary">{comment.name || "Anonymous"}</span>
                <time dateTime={comment.createdAt} className="text-sm text-text-muted">
                  {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                </time>
              </p>
              <p className="break-words whitespace-pre-wrap">{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
