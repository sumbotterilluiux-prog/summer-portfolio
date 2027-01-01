/**
 * A row of short stats, such as participant counts, for use in case study MDX.
 */
export function StatGrid({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <div
      className={`not-prose my-8 grid grid-cols-1 gap-3 sm:gap-4 ${
        items.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {items.map((item) => (
        <MetricBadge key={item.label} value={item.value} label={item.label} />
      ))}
    </div>
  );
}

export function MetricBadge({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-secondary px-5 py-4">
      <div className="text-3xl font-medium tracking-tight text-foreground">{value}</div>
      <div className="text-sm leading-snug text-muted-foreground">{label}</div>
    </div>
  );
}

/**
 * Headline results as stacked cards. Wrap the metric in **asterisks** to show it in the accent color.
 */
export function OutcomeStats({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <dl className="not-prose mb-12 mt-6 flex flex-col gap-5">
      {items.map((item) => (
        <div key={item.title} className="rounded-[2rem] border border-border bg-secondary p-7 sm:px-10 sm:py-9">
          <dt className="text-pretty font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
            {item.title.split("**").map((part, i) =>
              i % 2 ? (
                <span key={i} className="text-[hsl(var(--section-accent,var(--primary)))]">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </dt>
          <dd className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
