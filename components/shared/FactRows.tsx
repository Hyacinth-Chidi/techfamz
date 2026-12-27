/** A list of points as wide rows: the heading on the left, one or two sentences on the right. */
export function FactRows({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="rows">
      {items.map((item) => (
        <div key={item.title} className="grid gap-x-10 gap-y-1.5 py-6 md:grid-cols-[1.15fr_1fr] md:items-baseline">
          <h3 className="display display-3">{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
