"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "./ImageLightbox";

export interface BeforeAfterScreen {
  src: string;
  alt: string;
  caption?: string;
  /** The image's pixel size. When given, the tile shows the full-length screen. */
  width?: number;
  height?: number;
}

/**
 * Before and after screens side by side, each group under its own label.
 * Screens with a width and height show at full length, top-aligned, so the
 * whole page can be compared in place; others show the top of the screen in a
 * phone-shaped tile. Clicking opens a screen larger, and the arrows browse
 * every screen in this pair.
 * The image files are never altered.
 */
export function BeforeAfter({
  before,
  after,
  ratio = 390 / 844,
}: {
  before: BeforeAfterScreen[];
  after: BeforeAfterScreen[];
  /** Width / height of tiles for screens without a size. Defaults to an iPhone screen. */
  ratio?: number;
}) {
  const screens = [
    ...before.map((s) => ({ ...s, group: "Before" })),
    ...after.map((s) => ({ ...s, group: "After" })),
  ];
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = screens.length;
  const current = openIndex === null ? null : screens[openIndex];
  const step = (by: number) =>
    setOpenIndex((i) => (i === null ? i : (i + by + total) % total));

  const group = (label: "Before" | "After", items: BeforeAfterScreen[], offset: number) => (
    <div className="min-w-0">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div
        className="grid gap-3 sm:gap-4"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 220px))` }}
      >
        {items.map((item, i) => (
          <figure key={item.src} className="min-w-0">
            <button
              type="button"
              onClick={() => setOpenIndex(offset + i)}
              aria-label={`Enlarge ${label.toLowerCase()} screen: ${item.caption ?? item.alt}`}
              className="block w-full cursor-zoom-in rounded-lg border border-border bg-secondary p-2 transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-3"
            >
              {item.width && item.height ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="block h-auto w-full rounded"
                  loading="lazy"
                />
              ) : (
                <span
                  className="relative block w-full overflow-hidden rounded"
                  style={{ aspectRatio: ratio }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 45vw, 220px"
                    className="object-cover object-top"
                    loading="lazy"
                  />
                </span>
              )}
            </button>
            {item.caption && (
              <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="not-prose my-8 flex flex-col gap-8 md:flex-row md:items-start md:justify-center md:gap-12">
        {group("Before", before, 0)}
        {group("After", after, before.length)}
      </div>
      <p className="not-prose -mt-4 mb-8 text-center text-xs text-muted-foreground">
        Click any screen to enlarge, then use the arrows to compare
      </p>

      {current && (
        <ImageLightbox
          src={current.src}
          alt={current.alt}
          isOpen
          onClose={() => setOpenIndex(null)}
          onPrev={total > 1 ? () => step(-1) : undefined}
          onNext={total > 1 ? () => step(1) : undefined}
          label={`${current.group}${current.caption ? ` · ${current.caption}` : ""}`}
          scrollable
        />
      )}
    </>
  );
}
