/**
 * A rounded surface that holds one research step together: its label,
 * heading, short context and the visual that supports it.
 */
export function VisualCard({
  label,
  title,
  children,
}: {
  label?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="my-14 overflow-hidden rounded-[2rem] border border-border bg-secondary px-6 py-10 sm:px-12 sm:py-12 [&_figure]:mb-0">
      {label && (
        <p className="not-prose mb-0 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
          {label}
        </p>
      )}
      <h3 className="!mt-2 text-pretty !text-2xl !font-bold !leading-snug tracking-[-0.02em] sm:!text-[1.75rem]">
        {title}
      </h3>
      {children}
    </section>
  );
}
