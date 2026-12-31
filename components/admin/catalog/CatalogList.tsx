"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteCatalogEntry, moveCatalogUp, setCatalogVisible, type CatalogKind } from "@/app/admin/catalog-actions";
import { EmptyState, PageHeader } from "@/components/admin/AdminUI";
import { useConfirm } from "@/components/admin/ConfirmProvider";
import { runAction } from "@/components/admin/run-action";
import { ProductIcon } from "@/components/catalog/ProductIcon";
import { ServiceArt } from "@/components/catalog/ServiceArt";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type CatalogRow = {
  id: string;
  name: string;
  about: string;
  status: string;
  /** What stands in front of the name: a drawing for a service, a logo for a product. */
  picture: { art: string } | { icon: string };
};

const STATUS: Record<string, string> = { live: "Live", soon: "Coming soon", hidden: "Hidden" };

const WORDS = {
  services: { title: "Services", one: "service", add: "Add service", about: "What clients can hire you for.", order: "They show on the site in this order. The first six are on the home page, and the first four on phones." },
  products: { title: "Products", one: "product", add: "Add product", about: "Software that Techfamz made and runs.", order: "They show on the site in this order. The home page shows the ones you marked large first." },
};

const action = "h-11 cursor-pointer font-[650] text-accent-blue-light underline-offset-4 hover:underline disabled:cursor-default disabled:text-text-muted disabled:no-underline disabled:opacity-60";

/** The list of services or products: their order, whether visitors see them, and the way to change them. */
export function CatalogList({ kind, rows }: { kind: CatalogKind; rows: CatalogRow[] }) {
  const words = WORDS[kind];
  const router = useRouter();
  const confirm = useConfirm();
  const [busy, setBusy] = useState(false);

  async function run(work: () => Promise<unknown>) {
    setBusy(true);
    await work();
    router.refresh();
    setBusy(false);
  }

  const toggle = (row: CatalogRow) =>
    run(() => {
      const show = row.status === "hidden";
      return runAction(setCatalogVisible(kind, row.id, show), show ? `${row.name} is on the site` : `${row.name} is hidden`);
    });

  async function remove(row: CatalogRow) {
    const ok = await confirm({
      title: `Delete ${row.name}?`,
      description: "Its page and all its words are deleted for good. To keep them, hide it instead.",
      confirmLabel: `Delete ${words.one}`,
      destructive: true,
    });
    if (ok) await run(() => runAction(deleteCatalogEntry(kind, row.id), `${row.name} is deleted`));
  }

  const add = (
    <Button asChild>
      <Link href={`/admin/${kind}/new`}>{words.add}</Link>
    </Button>
  );

  return (
    <>
      <PageHeader title={words.title} description={words.about} actions={rows.length > 0 && add} />
      {rows.length === 0 ? (
        <EmptyState title={`No ${kind} yet`} description="Add the first one. It stays hidden until you publish it." action={add} />
      ) : (
        <>
          <ul className="rows">
            {rows.map((row, i) => (
              <li key={row.id} className="grid grid-cols-[56px_minmax(0,1fr)] items-center gap-x-[18px] gap-y-1 py-4 lg:grid-cols-[56px_minmax(0,1fr)_110px_auto]">
                {"art" in row.picture ? <ServiceArt art={row.picture.art} className="[--ac:var(--bg-primary)]!" /> : <ProductIcon name={row.name} icon={row.picture.icon} className="size-12 rounded-[11px]" />}
                <div className="min-w-0">
                  <Link href={`/admin/${kind}/${row.id}`} className="font-[650] break-words text-text-primary hover:underline hover:decoration-brand hover:decoration-2 hover:underline-offset-4">
                    {row.name}
                  </Link>
                  <p className="line-clamp-2 text-sm text-text-muted">{row.about}</p>
                </div>
                <p className="col-start-2 lg:col-start-auto">
                  <span className={cn("text-[0.9375rem] whitespace-nowrap", row.status === "live" ? "text-text-secondary" : "tag bg-brand text-white")}>{STATUS[row.status] ?? row.status}</span>
                </p>
                <div className="col-start-2 flex flex-wrap gap-x-[18px] lg:col-start-auto">
                  <button type="button" className={action} disabled={busy || i === 0} onClick={() => run(() => runAction(moveCatalogUp(kind, row.id)))} aria-label={`Move ${row.name} up`}>
                    Up
                  </button>
                  <Link href={`/admin/${kind}/${row.id}`} className={cn(action, "flex items-center")} aria-label={`Edit ${row.name}`}>
                    Edit
                  </Link>
                  <button type="button" className={action} disabled={busy} onClick={() => toggle(row)} aria-label={`${row.status === "hidden" ? "Show" : "Hide"} ${row.name}`}>
                    {row.status === "hidden" ? "Show" : "Hide"}
                  </button>
                  <button type="button" className={cn(action, "text-danger")} disabled={busy} onClick={() => remove(row)} aria-label={`Delete ${row.name}`}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[62ch] text-sm text-text-muted">{words.order} A new one stays hidden until you publish it.</p>
        </>
      )}
    </>
  );
}
