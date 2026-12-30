/**
 * An anonymized JTBD focus map: the stages of a sales rep's day as columns,
 * with placeholder job cards shaded by the gap between importance and
 * satisfaction. Holds no real job names or scores. Uses the section accent.
 */
type Gap = "high" | "medium" | "low";

const stages: { name: string; highlight: boolean; jobs: Gap[] }[] = [
  { name: "Pre-route", highlight: true, jobs: ["high", "high", "medium", "low"] },
  { name: "Goal prep", highlight: true, jobs: ["high", "high", "medium", "low"] },
  { name: "Visit", highlight: false, jobs: ["medium", "low", "low"] },
  { name: "Execution", highlight: true, jobs: ["high", "high", "medium"] },
  { name: "Wrap-up", highlight: false, jobs: ["medium", "low", "low"] },
  { name: "Post-route", highlight: true, jobs: ["high", "high", "medium", "low"] },
];

const card: Record<Gap, string> = {
  high: "bg-[hsl(var(--section-accent,var(--primary)))]",
  medium: "bg-white shadow-[inset_0_0_0_100px_hsl(var(--section-accent,var(--primary))/0.16)] dark:bg-background",
  low: "border border-border bg-white dark:bg-background",
};

const bar: Record<Gap, string> = {
  high: "bg-white/55 dark:bg-background/45",
  medium: "bg-[hsl(var(--section-accent,var(--primary))/0.35)]",
  low: "bg-[hsl(var(--border))]",
};

const legend: { gap: Gap; label: string }[] = [
  { gap: "high", label: "Largest gap" },
  { gap: "medium", label: "Moderate gap" },
  { gap: "low", label: "Smaller gap" },
];

// Placeholder "text line" widths, varied so the cards don't look identical.
const lineWidths = [
  ["72%", "40%"],
  ["50%", "50%"],
  ["62%", "36%"],
  ["44%", "58%"],
];

export function GapFocusMap() {
  return (
    <figure
      className="not-prose my-10 rounded-[2rem] border border-border bg-secondary px-6 py-10 sm:px-12 sm:py-12"
      aria-label="Focus map of a sales representative's day. The largest gaps between importance and satisfaction were in pre-route planning, goal preparation, execution and post-route wrap-up. Visit and wrap-up showed only moderate or smaller gaps."
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--section-accent,var(--primary)))]">
            Sales representative jobs
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-foreground">
            Where the largest gaps appeared
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground">
          {legend.map((item) => (
            <li key={item.gap} className="flex items-center gap-2">
              <span aria-hidden className={`h-3.5 w-3.5 rounded ${card[item.gap]}`} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((stage) => (
          <div key={stage.name} className="flex flex-col gap-2">
            <div
              className={`rounded-xl border bg-white px-3 dark:bg-background py-3.5 text-center font-display text-base font-semibold ${
                stage.highlight
                  ? "border-[1.5px] border-[hsl(var(--section-accent,var(--primary)))] text-[hsl(var(--section-accent,var(--primary)))]"
                  : "border-border text-muted-foreground"
              }`}
            >
              {stage.name}
            </div>
            {stage.jobs.map((gap, i) => (
              <div
                key={i}
                className={`flex h-12 flex-col items-center justify-center gap-1.5 rounded-[10px] ${card[gap]}`}
              >
                {lineWidths[i % lineWidths.length].map((w, j) => (
                  <span key={j} className={`h-1.5 rounded-full ${bar[gap]}`} style={{ width: w }} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <figcaption className="mt-8 text-sm text-muted-foreground">
        Illustrative. Jobs and ratings are generalized to protect confidential information.
      </figcaption>
    </figure>
  );
}
