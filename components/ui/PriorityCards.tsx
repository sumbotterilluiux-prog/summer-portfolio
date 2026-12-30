/**
 * A set of parallel recommendations shown as cards, each tied to a stage of
 * the user's day. Matches the DayFlow card style, without arrows.
 * Stacks on small screens. Uses the case study's section accent.
 */
export function PriorityCards({
  items,
}: {
  items: { label: string; title: string; text: string }[];
}) {
  return (
    <ol className="not-prose my-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="rounded-xl border border-border bg-secondary px-5 py-6"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--section-accent,var(--primary))/0.12)] text-xs font-semibold text-[hsl(var(--section-accent,var(--primary)))]">
              {i + 1}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
              {item.label}
            </span>
          </div>
          <p className="mt-4 text-pretty font-display text-xl font-semibold leading-snug text-foreground">
            {item.title}
          </p>
          <p className="mt-2 text-pretty text-base leading-relaxed text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
