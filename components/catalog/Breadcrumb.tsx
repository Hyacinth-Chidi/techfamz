import Link from "next/link";

/** The way back from the page of one service or product. */
export function Breadcrumb({ href, label, here }: { href: string; label: string; here: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-x-2 text-[0.9375rem] text-text-muted">
        <li>
          <Link href={href} className="font-[650] text-accent-blue-light underline-offset-4 hover:underline">
            {label}
          </Link>
          <span aria-hidden="true"> /</span>
        </li>
        <li aria-current="page" className="min-w-0 break-words">
          {here}
        </li>
      </ol>
    </nav>
  );
}
