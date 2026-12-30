export function Quote({
  children,
  author,
  role,
  variant = "default",
}: {
  children: React.ReactNode;
  author?: string;
  role?: string;
  variant?: "default" | "centered" | "card";
}) {
  if (variant === "card") {
    return (
      <figure className="not-prose flex flex-col items-center justify-center rounded-2xl bg-secondary px-6 py-10 text-center sm:px-10">
        <blockquote className="max-w-sm text-balance text-lg leading-relaxed text-foreground">
          &ldquo;{children}&rdquo;
        </blockquote>
        {author && (
          <figcaption className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">
            {author}
            {role && ` · ${role}`}
          </figcaption>
        )}
      </figure>
    );
  }

  if (variant === "centered") {
    return (
      <figure className="not-prose mx-auto my-12 max-w-2xl text-center">
        <blockquote className="text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-[1.75rem]">
          &ldquo;{children}&rdquo;
        </blockquote>
        {author && (
          <figcaption className="mt-4 text-sm text-muted-foreground">
            {author}
            {role && ` · ${role}`}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="not-prose my-10 max-w-3xl border-l border-border pl-6">
      <blockquote className="font-display text-2xl leading-snug text-foreground sm:text-[1.75rem]">
        {children}
      </blockquote>
      {author && (
        <figcaption className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {author}
          {role && ` · ${role}`}
        </figcaption>
      )}
    </figure>
  );
}

/** Highlights a key phrase inside a quote in the case study's accent color. */
export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-semibold text-[hsl(var(--section-accent,var(--primary)))]">
      {children}
    </span>
  );
}

/** Places quote cards side by side, stacking on small screens. */
export function QuoteGrid({ children }: { children: React.ReactNode }) {
  return <div className="not-prose my-10 grid gap-4 md:grid-cols-2">{children}</div>;
}
