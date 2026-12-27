"use client";

import { Cover } from "@/components/brand/Cover";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

/**
 * Shows the post laid out like the public article page (app/(site)/blog/[slug]):
 * category, title, excerpt, reading time, cover picture and the "prose article" body.
 */
export function PreviewDialog({
  open,
  onOpenChange,
  html,
  title,
  excerpt,
  category,
  coverImage,
  minutes,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  html: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  minutes: number;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden bg-bg-primary p-0 sm:max-w-[840px]">
        <p className="flex h-14 shrink-0 items-center border-b border-border-glass pr-14 pl-5 text-[0.9375rem] font-[650] md:pl-10">Preview: how readers will see this post</p>

        <div className="overflow-y-auto px-5 py-8 md:px-10 md:py-10">
          <article className="mx-auto max-w-[712px]">
            <header className="mb-8">
              {category && <p className="mb-5 text-[0.90625rem] font-semibold text-accent-blue-light">{category}</p>}
              <DialogTitle className="mb-5 text-[clamp(1.875rem,4vw,2.875rem)] leading-[1.08] tracking-[-0.024em] wrap-break-word [font-stretch:112%]">
                {title.trim() || "Untitled post"}
              </DialogTitle>
              {excerpt.trim() ? (
                <DialogDescription className="mb-4 text-lg leading-normal text-text-muted md:text-[1.3125rem]">{excerpt}</DialogDescription>
              ) : (
                <DialogDescription className="sr-only">Preview of the post as readers will see it.</DialogDescription>
              )}
              <p className="text-[0.9375rem] text-text-muted">{minutes} min read</p>
            </header>

            {coverImage && <Cover src={coverImage} alt={title || "Cover picture"} cut={80} sizes="(min-width: 768px) 712px, 92vw" className="mb-10" />}

            {html ? (
              <div className="prose article" dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <p className="text-text-muted">Nothing written yet.</p>
            )}
          </article>
        </div>
      </DialogContent>
    </Dialog>
  );
}
