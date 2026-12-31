"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { saveProduct } from "@/app/admin/catalog-actions";
import { uploadImage } from "@/app/admin/(shell)/editor/[id]/editor-utils";
import { adminLabelClass, FieldNote } from "@/components/admin/AdminUI";
import { ProductIcon } from "@/components/catalog/ProductIcon";
import { MAX_PICTURES, PRODUCT_KINDS, type ProductInput } from "@/lib/catalog/input";
import { EntryFrame } from "./EntryFrame";
import { Choice, Field, useEntryForm } from "./form-parts";

export const PRODUCTS_LIST = { href: "/admin/products", label: "Back to products" };

/** A screen of a phone is much higher than it is wide. The site puts it in a phone, and other pictures in a window. */
async function shapeOf(file: File): Promise<"phone" | "wide"> {
  const picture = await createImageBitmap(file);
  const shape = picture.height > picture.width * 1.4 ? "phone" : "wide";
  picture.close();
  return shape;
}

function UploadLink({ label, busy, onPick }: { label: string; busy: boolean; onPick: (file: File) => void }) {
  return (
    <label className="under relative inline-block cursor-pointer has-disabled:cursor-default has-disabled:opacity-60 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-(--focus)">
      {busy ? "Uploading…" : label}
      <input
        type="file"
        accept="image/*"
        disabled={busy}
        className="absolute inset-0 w-full cursor-pointer opacity-0"
        onChange={(e) => {
          const file = e.target.files?.[0];
          // So the same file can be chosen again
          e.target.value = "";
          if (file) onPick(file);
        }}
      />
    </label>
  );
}

export function ProductForm({ id, slug, initial }: { id: string; slug: string | null; initial: ProductInput }) {
  const { form, change, ...state } = useEntryForm({ initial, list: PRODUCTS_LIST.href, save: (data) => saveProduct(id, data) });
  const [uploading, setUploading] = useState<"icon" | "picture" | null>(null);

  async function upload(what: "icon" | "picture", file: File) {
    setUploading(what);
    try {
      const shape = await shapeOf(file).catch(() => {
        throw new Error("This file is not a picture the browser can open.");
      });
      const url = await uploadImage(file);
      if (what === "icon") return change({ icon: url });
      change((now) => ({ pictures: [...now.pictures, url], shape: now.pictures.length > 0 ? now.shape : shape }));
      if (form.pictures.length > 0 && shape !== form.shape) {
        toast.warning(form.shape === "phone" ? "The other pictures are phone screens, so the sides of this one are cut off." : "The other pictures are wide, so this one looks small.");
      }
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "The picture was not uploaded. Please try again.");
    } finally {
      setUploading(null);
    }
  }

  const linkButton = "cursor-pointer text-sm font-[650] text-accent-blue-light hover:underline hover:underline-offset-4";

  return (
    <EntryFrame
      heading={slug ? `Edit ${initial.name}` : "New product"}
      list={PRODUCTS_LIST}
      publicPath={slug && initial.status !== "hidden" ? `/products/${slug}` : null}
      dirty={state.dirty}
      saving={state.saving || uploading !== null}
      error={state.error}
      onSubmit={state.submit}
      onLeave={state.leave}
      side={
        <>
          <Choice
            legend="Status"
            value={form.status}
            onChange={(status) => change({ status })}
            options={[
              { value: "live", label: "Live" },
              { value: "soon", label: "Coming soon" },
              { value: "hidden", label: "Hidden" },
            ]}
          />
          <Choice legend="Type" value={form.kind} onChange={(kind) => change({ kind })} options={PRODUCT_KINDS.map((kind) => ({ value: kind, label: kind }))} />
          <label className="flex cursor-pointer items-start gap-3 font-semibold text-text-primary">
            <input type="checkbox" checked={form.featured} onChange={(e) => change({ featured: e.target.checked })} className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand" />
            Show it large on the home page
          </label>
          <Field label="Link" type="url" inputMode="url" value={form.url} onChange={(url) => change({ url })} note="The Google Play page or the website." />
          <Field label="Button text" value={form.linkText} onChange={(linkText) => change({ linkText })} note="Leave it empty for a fitting one, such as Get it on Google Play." />
          <div>
            <p className={adminLabelClass}>Logo</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <ProductIcon name={form.name} icon={form.icon} />
              <UploadLink label={form.icon ? "Change logo" : "Add logo"} busy={uploading === "icon"} onPick={(file) => upload("icon", file)} />
              {form.icon && (
                <button type="button" onClick={() => change({ icon: "" })} className={linkButton}>
                  Remove
                </button>
              )}
            </div>
          </div>
          <div>
            <p className={adminLabelClass}>Pictures</p>
            {form.pictures.length > 0 && (
              <ul className="mb-4 grid grid-cols-3 gap-3">
                {form.pictures.map((url, i) => (
                  <li key={url}>
                    <span className="relative block h-32 overflow-hidden bg-bg-secondary">
                      <Image src={url} alt={`Picture ${i + 1}`} fill sizes="120px" className="object-cover object-top" />
                    </span>
                    <span className="mt-1.5 flex flex-wrap gap-x-3">
                      <button type="button" onClick={() => change({ pictures: form.pictures.filter((one) => one !== url) })} className={linkButton} aria-label={`Remove picture ${i + 1}`}>
                        Remove
                      </button>
                      {i > 0 && (
                        <button type="button" onClick={() => change({ pictures: [url, ...form.pictures.filter((one) => one !== url)] })} className={linkButton} aria-label={`Put picture ${i + 1} first`}>
                          First
                        </button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {form.pictures.length < MAX_PICTURES ? (
              <UploadLink label="Add picture" busy={uploading === "picture"} onPick={(file) => upload("picture", file)} />
            ) : (
              <FieldNote>{MAX_PICTURES} pictures is the most. Remove one to add another.</FieldNote>
            )}
            <FieldNote>Screens of the product. The first one also shows on the home page.</FieldNote>
          </div>
        </>
      }
    >
      <Field label="Name" value={form.name} onChange={(name) => change({ name })} note={slug ? `The address stays www.techfamz.com/products/${slug}, so old links keep working.` : undefined} />
      <Field label="Title for Google" value={form.title} onChange={(title) => change({ title })} note="What it is, in the words people search for. For example: School Management Software" />
      <Field label="One line" value={form.line} onChange={(line) => change({ line })} />
      <Field label="Description" value={form.about} onChange={(about) => change({ about })} rows={5} />
      <Field label="What it does" value={form.features} onChange={(features) => change({ features })} rows={8} note="One on each line, like this: Fees: See who has paid." />
      <Field label="Facts" value={form.facts} onChange={(facts) => change({ facts })} rows={4} note="One on each line, like this: Works on: Android. The type and the maker are added by themselves." />
    </EntryFrame>
  );
}
