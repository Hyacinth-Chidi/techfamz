/** A quiet block with the cut corner, for a list that is empty or could not be loaded. */
export function EmptyBlock({ title, children, action }: { title?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="cut bg-bg-secondary px-6 pt-8 pb-20 [--c:64px] md:px-10 md:pt-12 md:pb-16 md:[--c:96px]">
      {title && <h3 className="display display-3 mb-3">{title}</h3>}
      <p className="max-w-[60ch]">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
