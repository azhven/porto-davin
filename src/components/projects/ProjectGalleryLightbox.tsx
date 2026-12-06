"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import {
  ImageLightboxModal,
  type LightboxImageItem,
} from "@/components/global/ImageLightboxModal";

interface ProjectGalleryLightboxProps {
  media: LightboxImageItem[];
}

export function ProjectGalleryLightbox({ media }: ProjectGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {media.map((item, idx) => (
          <figure
            key={`${item.src}-${idx}`}
            className="group overflow-hidden border border-border-subtle bg-surface-secondary"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden text-left"
              aria-label={`Open ${item.alt} in lightbox`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                className="object-cover grayscale transition-all duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-border-strong bg-surface/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            {item.caption ? (
              <figcaption className="border-t border-border-subtle px-3 py-2 font-mono text-xs text-ink-muted">
                {item.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      <ImageLightboxModal
        items={media}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
