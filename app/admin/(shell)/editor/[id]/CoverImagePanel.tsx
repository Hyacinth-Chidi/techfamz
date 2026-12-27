"use client";

import { useRef, useState, type DragEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/admin/AdminUI";
import { Cover } from "@/components/brand/Cover";
import { cn } from "@/lib/utils";
import { isImageFile, uploadImage } from "./editor-utils";

/** Cover image picker: upload (click or drop), preview, replace and remove (with undo). */
export function CoverImagePanel({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file || uploading) return;
    if (!isImageFile(file)) {
      toast.error("Choose an image file (JPG, PNG, WebP or GIF).");
      return;
    }
    setUploading(true);
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      console.error("Cover upload failed:", err);
      toast.error("Couldn't upload the cover image. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function remove() {
    const previous = value;
    onChange("");
    toast("Cover image removed", { action: { label: "Undo", onClick: () => onChange(previous) } });
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  }

  return (
    <Panel title="Cover picture" description="Shown at the top of the post and when it's shared. Use 16:9, at least 1200px wide.">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {value ? (
        <>
          <Cover src={value} alt="The cover picture of this post" cut={44} sizes="(min-width: 1024px) 340px, 92vw" className={cn(uploading && "opacity-50")} />
          <div className="mt-2 flex items-center gap-x-6" role="status">
            {uploading ? (
              <span className="py-2 text-text-muted">Uploading…</span>
            ) : (
              <>
                <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
                  Change picture
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={remove}>
                  Remove
                </Button>
              </>
            )}
          </div>
        </>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "cut flex aspect-video w-full cursor-pointer flex-col items-start justify-center gap-1 bg-bg-secondary px-6 text-left transition-colors [--c:44px]",
            "hover:bg-accent-blue-glow-soft focus-visible:outline-offset-[-3px] disabled:pointer-events-none",
            dragging && "bg-accent-blue-glow-soft"
          )}
        >
          <span className="text-lg font-[750] text-text-primary">{uploading ? "Uploading…" : "Add a picture"}</span>
          {!uploading && <span className="pr-8 text-[0.9375rem] text-text-muted">Click to choose one, or drop it here.</span>}
        </button>
      )}
    </Panel>
  );
}
