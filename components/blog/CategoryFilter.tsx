import Link from "next/link";

/** The categories as a row of links. The chosen one has the blue line. */
export function CategoryFilter({ categories, active }: { categories: string[]; active?: string }) {
  const choices = [{ label: "All", value: undefined }, ...categories.map((c) => ({ label: c, value: c }))];

  return (
    <nav aria-label="Categories" className="flex flex-wrap gap-x-6 gap-y-1">
      {choices.map(({ label, value }) => (
        <Link
          key={label}
          href={value ? `/blog?category=${encodeURIComponent(value)}` : "/blog"}
          scroll={false}
          aria-current={active === value ? "page" : undefined}
          className="tab"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
