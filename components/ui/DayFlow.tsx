/**
 * A short left-to-right sequence of phases, e.g. a field rep's typical day.
 * Stacks vertically on small screens. Uses the case study's section accent.
 */
export function DayFlow({
  steps,
}: {
  steps: { label: string; text: string }[];
}) {
  return (
    <ol className="not-prose my-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-12">
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="relative rounded-xl border border-border bg-secondary px-5 py-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--section-accent,var(--primary))/0.12)] text-xs font-semibold text-[hsl(var(--section-accent,var(--primary)))]">
              {i + 1}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
              {step.label}
            </span>
          </div>
          <p className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
            {step.text}
          </p>
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute -right-[2.375rem] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-sm text-muted-foreground sm:flex"
            >
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
