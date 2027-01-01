"use client";

import { useState, useEffect } from "react";

interface ReadingProgressProps {
  slug?: string;
}

const themeColors: Record<string, { light: string; dark: string }> = {
  "orchid-b": {
    light: "hsl(266 42% 46%)", // #6F44A7 - blue-violet
    dark: "hsl(263 64% 78%)",  // #BFA3EB - blue-violet dark
  },
  "sustainable-trades": {
    light: "hsl(150 30% 34%)", // #3D7157 - sage green
    dark: "hsl(148 28% 66%)",  // #90C1A7 - sage green dark
  },
  "najaa": {
    light: "hsl(36 92% 66%)", // #F8B859 - marigold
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

export function ReadingProgress({ slug }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkDarkMode();

    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, scrollProgress)));
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  // Get theme color based on slug, fallback to CSS variable
  const getProgressColor = () => {
    if (!mounted || !slug || !themeColors[slug]) {
      return "hsl(var(--case-accent))";
    }
    return isDark ? themeColors[slug].dark : themeColors[slug].light;
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-border">
      <div
        className="h-full transition-[width] duration-75"
        style={{
          width: `${progress}%`,
          backgroundColor: getProgressColor(),
        }}
      />
    </div>
  );
}
