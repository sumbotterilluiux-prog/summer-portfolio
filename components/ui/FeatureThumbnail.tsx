"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ImageLightbox } from "./ImageLightbox";

export function FeatureThumbnail({
  src,
  srcDark,
  alt,
  caption,
  contain = false,
  zoomable = false,
  card = false,
  ratio = 16 / 10,
  highlight,
  imageRadius,
  hug = false,
}: {
  src: string;
  srcDark?: string;
  alt: string;
  caption?: string;
  contain?: boolean;
  zoomable?: boolean;
  /**
   * Present the image on a padded card styled like the outcome metric cards.
   * The image is only scaled to fit (never cropped or recoloured); the card
   * supplies the light/dark background.
   */
  card?: boolean;
  /** Card only: the image's width / height, so a highlight can be placed on it. */
  ratio?: number;
  /**
   * Card only: outline drawn over part of the image (page styling, the image
   * file is untouched). Values are percentages of the image's width/height.
   */
  highlight?: { left: number; top: number; width: number; height: number };
  /**
   * Card only: round the image's corners on the page, as a percentage of its
   * width (for frames exported with square corners). The file is untouched.
   */
  imageRadius?: number;
  /**
   * Card only: size the card to the image's own shape (from `ratio`) instead of
   * the fixed 16:10 box, so wide images don't leave empty bands above and below.
   */
  hug?: boolean;
}) {
  const [isDark, setIsDark] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    // Check initial theme
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const imageSrc = srcDark && isDark ? srcDark : src;

  const handleClick = () => {
    if (zoomable) {
      setIsLightboxOpen(true);
    }
  };

  return (
    <>
      <figure className="not-prose my-6">
        <div
          className={`w-full ${
            card
              ? `${hug ? "" : "aspect-[16/10] "}rounded-2xl border border-border bg-secondary ${hug ? "p-3 sm:p-5 lg:p-6" : "p-4 sm:p-8 lg:p-10"}`
              : `overflow-hidden rounded-lg border border-border bg-secondary ${contain ? "" : "aspect-[16/10]"}`
          } ${zoomable ? "cursor-zoom-in transition-transform hover:scale-[1.01]" : ""}`}
          onClick={handleClick}
          role={zoomable ? "button" : undefined}
          tabIndex={zoomable ? 0 : undefined}
          onKeyDown={zoomable ? (e) => e.key === "Enter" && handleClick() : undefined}
          aria-label={zoomable ? `Click to enlarge ${alt}` : undefined}
        >
          {card ? (
            // The image box takes the image's own shape (centred in the padded card),
            // so highlight percentages line up with the picture at every size.
            <div className={`relative mx-auto max-w-full ${hug ? "w-full" : "h-full"}`} style={{ aspectRatio: ratio }}>
              <Image
                src={imageSrc}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1072px"
                className={`object-contain ${hug ? "" : "drop-shadow-[0_8px_24px_rgba(14,26,43,0.12)]"}`}
                // Horizontal radius is % of width, vertical % of height: scale the
                // vertical value by the ratio so the corners stay circular.
                style={imageRadius ? { borderRadius: `${imageRadius}% / ${imageRadius * ratio}%` } : undefined}
                loading="lazy"
              />
              {highlight && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-[clamp(4px,1vw,12px)] border-2 border-case-accent shadow-[0_0_0_4px_hsl(var(--case-accent)/0.15)]"
                  style={{
                    left: `${highlight.left}%`,
                    top: `${highlight.top}%`,
                    width: `${highlight.width}%`,
                    height: `${highlight.height}%`,
                  }}
                />
              )}
            </div>
          ) : (
            <Image
              src={imageSrc}
              alt={alt}
              width={1600}
              height={1000}
              className={`w-full ${contain ? "h-auto object-contain" : "h-full object-cover"}`}
              loading="lazy"
            />
          )}
        </div>
        {(caption || zoomable) && (
          <figcaption className="mt-2 text-center text-sm text-muted-foreground">
            {caption}
            {zoomable && !caption && (
              <span className="flex items-center justify-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-3.5 w-3.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                  />
                </svg>
                Click to enlarge
              </span>
            )}
            {zoomable && caption && (
              <span className="ml-2 inline-flex items-center gap-1 opacity-70">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-3.5 w-3.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
                  />
                </svg>
                Click to enlarge
              </span>
            )}
          </figcaption>
        )}
      </figure>

      {zoomable && (
        <ImageLightbox
          src={imageSrc}
          alt={alt}
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </>
  );
}
