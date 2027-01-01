/**
 * A case study section heading with a small uppercase label above it,
 * e.g. "THE PROBLEM" over a heading that states the section's takeaway.
 *
 * Renders as a fragment so the h2 stays a direct child of the prose
 * container and keeps the page's heading spacing rules.
 */
export function SectionHeader({
  label,
  children,
}: {
  label: string;
  children?: React.ReactNode;
}) {
  const labelClass =
    "not-prose mb-0 mt-20 text-sm font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))] first:mt-0";

  // Without a title, the label is the section's heading
  if (!children) {
    return <h2 className={`${labelClass} !font-sans !leading-normal !tracking-[0.14em] [&+h3]:!mt-6`}>{label}</h2>;
  }

  return (
    <>
      <p className={labelClass}>
        {label}
      </p>
      <h2 className="!mt-3 text-pretty !text-3xl !font-bold !leading-tight tracking-[-0.025em] sm:!text-[2.5rem]">
        {children}
      </h2>
    </>
  );
}

/**
 * A single framing statement, such as the problem or a "How might we"
 * question, in a band that stretches close to the viewport edges.
 * Pass `heading` when the statement opens a section, so it renders as an h2,
 * or `tone="marigold"` for a warm band that stands out from the page.
 */
export function Statement({
  label,
  heading = false,
  tone,
  children,
}: {
  label?: string;
  heading?: boolean;
  tone?: "marigold";
  children: React.ReactNode;
}) {
  const textClass =
    "mx-auto mt-4 max-w-4xl text-pretty font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-foreground sm:text-[2.25rem] sm:leading-[1.25] [&_p]:m-0";

  return (
    <section
      className={`not-prose relative left-1/2 my-20 w-[calc(100vw-2rem)] -translate-x-1/2 rounded-[2rem] ${
        tone === "marigold" ? "bg-[hsl(var(--marigold-band))]" : "bg-secondary"
      } px-6 py-14 text-center first:mt-0 sm:w-[calc(100vw-3rem)] sm:px-12 sm:py-20`}
    >
      {label && (
        <p
          className={`text-sm font-semibold uppercase tracking-[0.14em] ${
            tone === "marigold" ? "text-[hsl(var(--case-accent-najaa))]" : "text-[hsl(var(--section-accent,var(--primary)))]"
          }`}
        >
          {label}
        </p>
      )}
      {heading ? (
        <h2 className={textClass}>{children}</h2>
      ) : (
        <div className={textClass}>{children}</div>
      )}
    </section>
  );
}

/**
 * A prominent, centered callout for one key line, such as the question the
 * research set out to answer. Lighter than a full-bleed Statement band.
 */
export function PullStatement({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="not-prose my-16 rounded-2xl border border-[hsl(var(--section-accent,var(--primary))/0.25)] bg-[hsl(var(--section-accent,var(--primary))/0.06)] px-6 py-10 text-center sm:px-12 sm:py-12">
      {label && (
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
          {label}
        </p>
      )}
      <p className="mx-auto mt-3 max-w-3xl text-pretty font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-foreground sm:text-[2rem]">
        {children}
      </p>
    </aside>
  );
}

/**
 * A smaller heading for a step inside a section, e.g. "01 / AFFINITY MAPPING"
 * over a heading that states what that step found. The label is optional.
 */
export function SubsectionHeader({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {label && (
        <p className="not-prose mb-0 mt-14 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
          {label}
        </p>
      )}
      <h3
        className={`${label ? "!mt-2" : "!mt-14"} text-pretty !text-2xl !font-bold !leading-snug tracking-[-0.02em] sm:!text-[1.75rem]`}
      >
        {children}
      </h3>
    </>
  );
}
