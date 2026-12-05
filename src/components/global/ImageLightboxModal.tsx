"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxModalProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (hasMultiple && event.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onChangeIndex]);

  const currentItem =
    activeIndex !== null ? items[activeIndex] : undefined;

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-black/90 p-4 text-white backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview lightbox"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-300">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/25 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative mx-auto my-4 flex h-[68vh] w-full max-w-5xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-full w-full">
              <Image
                src={currentItem.src}
                alt={currentItem.alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex(
                      (activeIndex - 1 + items.length) % items.length,
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/25 bg-black/60 text-white transition-colors hover:bg-black/85"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex + 1) % items.length)
                  }
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/25 bg-black/60 text-white transition-colors hover:bg-black/85"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {/* Caption */}
          <div
            className="mx-auto max-w-2xl text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="font-mono text-xs text-neutral-300">
              {currentItem.caption || currentItem.alt}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
