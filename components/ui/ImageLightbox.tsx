"use client";

import { useEffect, useCallback } from "react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
  /** Optional gallery navigation: when given, arrow buttons and keys move through a set. */
  onPrev?: () => void;
  onNext?: () => void;
  /** Optional label shown above the image, e.g. "2 / 4 · Basic dashboard". */
  label?: string;
  /**
   * For tall images such as full-length phone screens: show the image at a
   * readable width and let it scroll, instead of shrinking it to the screen height.
   */
  scrollable?: boolean;
}

export function ImageLightbox({ src, alt, isOpen, onClose, onPrev, onNext, label, scrollable = false }: ImageLightboxProps) {
  const isGallery = Boolean(onPrev || onNext);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && onPrev) {
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        onNext();
      }
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Enlarged view of ${alt}`}
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 rounded-full bg-background/90 p-2 text-foreground shadow-lg transition-colors hover:bg-secondary"
        aria-label="Close lightbox"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-6 w-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Gallery position and caption */}
      {label && (
        <p className="absolute left-4 top-6 z-10 text-sm font-medium text-foreground" aria-live="polite">
          {label}
        </p>
      )}

      {/* Previous / next */}
      {onPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground shadow-lg transition-colors hover:bg-secondary md:left-4"
          aria-label="Previous image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
      )}
      {onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground shadow-lg transition-colors hover:bg-secondary md:right-4"
          aria-label="Next image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      )}

      {/* Image container */}
      {scrollable ? (
        // key resets the scroll position to the top when browsing to another image
        <div
          key={src}
          className="relative z-10 max-h-[84vh] overflow-y-auto rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="block h-auto w-[min(420px,calc(100vw-7rem))]"
          />
        </div>
      ) : (
        <div
          className="relative z-10 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className={`max-h-[90vh] rounded-lg object-contain shadow-2xl ${isGallery ? "max-w-[calc(100vw-7rem)] md:max-w-[calc(100vw-9rem)]" : "max-w-[90vw]"}`}
          />
        </div>
      )}

      {/* Hint text */}
      <p className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-sm text-muted-foreground">
        {isGallery && (
          <>
            Use <kbd className="rounded bg-secondary px-1.5 py-0.5 text-xs font-medium">←</kbd>{" "}
            <kbd className="rounded bg-secondary px-1.5 py-0.5 text-xs font-medium">→</kbd> to browse ·{" "}
          </>
        )}
        {scrollable && <>Scroll to see the full screen · </>}
        Press <kbd className="rounded bg-secondary px-1.5 py-0.5 text-xs font-medium">Esc</kbd> or click anywhere to close
      </p>
    </div>
  );
}
