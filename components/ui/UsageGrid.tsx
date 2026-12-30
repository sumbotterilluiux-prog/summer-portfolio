/**
 * A 10×10 grid showing what share of features saw engagement,
 * beside a large headline stat. Uses the case study's section accent.
 */
export function UsageGrid({
  usedPercent = 10,
  stat = "90%",
  caption = "of features went unused",
  usedLabel = "10% used",
  unusedLabel = "90% unused",
}: {
  usedPercent?: number;
  stat?: string;
  caption?: string;
  usedLabel?: string;
  unusedLabel?: string;
}) {
  const accent = "bg-[hsl(var(--section-accent,var(--primary)))]";
  const muted = "bg-[hsl(var(--border))]";
  const cells = Array.from({ length: 100 }, (_, i) => i < usedPercent);

  return (
    <figure
      className="not-prose mx-auto my-10 grid grid-cols-1 items-center gap-10 rounded-[2rem] border border-border bg-secondary px-6 py-10 sm:w-fit sm:grid-cols-[auto_auto] sm:gap-14 sm:px-12 sm:py-12"
      aria-label={`${stat} ${caption}: ${usedLabel}, ${unusedLabel}`}
    >
      <div>
        <p className="font-display text-7xl font-bold leading-none tracking-[-0.04em] text-foreground sm:text-[9rem]">
          {stat}
        </p>
        <p className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-[2rem]">
          {caption}
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-base font-semibold sm:text-lg">
          <li className="flex items-center gap-2.5 text-[hsl(var(--section-accent,var(--primary)))]">
            <span aria-hidden className={`h-4 w-4 rounded sm:h-5 sm:w-5 ${accent}`} />
            {usedLabel}
          </li>
          <li className="flex items-center gap-2.5 text-muted-foreground">
            <span aria-hidden className={`h-4 w-4 rounded sm:h-5 sm:w-5 ${muted}`} />
            {unusedLabel}
          </li>
        </ul>
      </div>
      <div aria-hidden className="grid w-full max-w-[22rem] grid-cols-10 gap-1.5 justify-self-center sm:w-[22rem] sm:gap-2">
        {cells.map((used, i) => (
          <span key={i} className={`aspect-square rounded-md ${used ? accent : muted}`} />
        ))}
      </div>
    </figure>
  );
}
