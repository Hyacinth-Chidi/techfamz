import Link from "next/link";
import { EmptyState, FormError } from "@/components/admin/AdminUI";
import { editorColumns, EditorHeader, unsavedClass } from "@/components/admin/editor/EditorFrame";
import { Button } from "@/components/ui/button";

/** The page around the form of a service or a product: the way back, the state, Save, and two columns. */
export function EntryFrame({
  heading,
  list,
  publicPath,
  dirty,
  saving,
  error,
  onSubmit,
  onLeave,
  side,
  children,
}: {
  heading: string;
  /** The list this entry belongs to, such as { href: "/admin/products", label: "Back to products" }. */
  list: { href: string; label: string };
  /** The page visitors see, when they can see it. */
  publicPath: string | null;
  dirty: boolean;
  saving: boolean;
  error: string;
  onSubmit: (e: React.FormEvent) => void;
  onLeave: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  side: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <EditorHeader
        heading={heading}
        back={
          <Link href={list.href} onClick={onLeave} className="under">
            {list.label}
          </Link>
        }
        state={
          <>
            {publicPath && (
              <a href={publicPath} target="_blank" rel="noopener noreferrer" className="font-[650] text-accent-blue-light hover:underline hover:underline-offset-4">
                View on the site
              </a>
            )}
            {dirty && <span className={unsavedClass}>Unsaved changes</span>}
          </>
        }
        actions={
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
        }
      />
      {error && <FormError className="mb-8">{error}</FormError>}
      <div className={editorColumns}>
        <div className="grid min-w-0 gap-7">{children}</div>
        <div className="grid min-w-0 gap-8">{side}</div>
      </div>
    </form>
  );
}

export function NotFoundEntry({ what, list }: { what: string; list: { href: string; label: string } }) {
  return (
    <>
      <EditorHeader
        heading={`${what} not found`}
        back={
          <Link href={list.href} className="under">
            {list.label}
          </Link>
        }
      />
      <EmptyState title={`${what} not found`} description="It doesn't exist any more. It may have been deleted." />
    </>
  );
}
