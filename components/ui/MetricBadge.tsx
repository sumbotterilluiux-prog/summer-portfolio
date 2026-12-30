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
