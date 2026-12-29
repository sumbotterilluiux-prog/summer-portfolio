"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "./ImageLightbox";

export interface ImageGridItem {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * A compact grid of equal-sized image tiles. Each tile opens its image full
 * size in the lightbox, where the arrows (buttons or keys) browse only the
 * images in this grid. The image files are never altered.
 */
export function ImageGrid({
  items,
  ratio = 1440 / 1024,
  columns = 2,
  fit = "contain",
}: {
  items: ImageGridItem[];
  /** Width / height of every tile, so rows line up even when images differ. */
  ratio?: number;
  /**
   * 2: one column on small screens, two from `sm` (for desktop screens).
   * 4: two columns on small screens, four from `lg` (phone screens).
   */
  columns?: 2 | 4;
  /**
   * contain: scale the whole image into its tile.
   * top: fill the tile width and show the top of the image, for tall phone
   * screens; the full-length image scrolls in the lightbox.
   */
  fit?: "contain" | "top";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = items.length;
  const current = openIndex === null ? null : items[openIndex];
  const step = (by: number) =>
    setOpenIndex((i) => (i === null ? i : (i + by + total) % total));

  return (
    <>
      <div
        className={`not-prose mx-auto my-8 grid ${
          columns === 4
            ? "grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
            : "max-w-4xl gap-x-6 gap-y-6 sm:grid-cols-2"
        }`}
      >
        {items.map((item, index) => (
          <figure key={item.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Enlarge ${item.caption ?? item.alt}`}
              className="block w-full cursor-zoom-in rounded-lg border border-border bg-secondary p-3 transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-4"
            >
              <span
                className={`relative block w-full ${fit === "top" ? "overflow-hidden rounded" : ""}`}
                style={{ aspectRatio: ratio }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={columns === 4 ? "(max-width: 1024px) 50vw, 260px" : "(max-width: 640px) 100vw, 440px"}
                  className={fit === "top" ? "object-cover object-top" : "object-contain"}
                  loading="lazy"
                />
              </span>
            </button>
            {item.caption && (
              <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <p className="not-prose -mt-4 mb-8 text-center text-xs text-muted-foreground">
        Click any screen to enlarge, then use the arrows to browse
      </p>

      {current && (
        <ImageLightbox
          src={current.src}
          alt={current.alt}
          isOpen
          onClose={() => setOpenIndex(null)}
          onPrev={total > 1 ? () => step(-1) : undefined}
          onNext={total > 1 ? () => step(1) : undefined}
          label={`${(openIndex ?? 0) + 1} / ${total}${current.caption ? ` · ${current.caption}` : ""}`}
          scrollable={fit === "top"}
        />
      )}
    </>
  );
}
