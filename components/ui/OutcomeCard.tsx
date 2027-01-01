"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const themeColors: Record<string, { light: string; dark: string }> = {
  "orchid-b": {
    light: "hsl(266 42% 46%)", // #6F44A7 - blue-violet
    dark: "hsl(263 64% 78%)",   // #BFA3EB - blue-violet dark
  },
  "sustainable-trades": {
    light: "hsl(150 30% 34%)", // #3D7157 - sage green
    dark: "hsl(148 28% 66%)",  // #90C1A7 - sage green dark
  },
  "najaa": {
    light: "hsl(36 92% 30%)", // #935B06 - deep marigold (text-safe)
    dark: "hsl(36 92% 66%)",  // #F8B859 - marigold
  },
  "fop-user-research": {
    light: "hsl(340 50% 43%)", // #A3365A - deep rose
    dark: "hsl(342 77% 78%)",  // #F29AB5 - rose dark
  },
  "image-capture-recognition": {
    light: "hsl(202 80% 30%)", // #0F5D8A - deep sky
    dark: "hsl(202 75% 72%)",  // #82C6ED - sky dark
  },
};

export function OutcomeCard({
  metric,
  title,
  description,
}: {
  metric: string;
  title: string;
  description: string;
}) {
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Extract slug from pathname (e.g., /work/najaa -> najaa)
  const slug = pathname?.split("/").pop() || "";
  const colors = themeColors[slug];
  const accentColor = colors
    ? (isDark ? colors.dark : colors.light)
    : "hsl(var(--case-accent))";

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-secondary p-6">
      <span
        className="text-4xl font-medium tracking-[-0.03em] lg:text-5xl"
        style={{ color: accentColor }}
      >
        {metric}
      </span>
      <h4 className="mb-2 mt-3 text-lg font-semibold text-foreground">{title}</h4>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export function OutcomeCardGrid({
  children,
  columns = 3,
}: {
  children: React.ReactNode;
  columns?: 2 | 3;
}) {
  return (
    <div
      className={`my-8 grid gap-6 ${
        columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
      }`}
    >
      {children}
    </div>
  );
}
