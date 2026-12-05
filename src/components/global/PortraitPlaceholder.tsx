"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface PortraitPlaceholderProps {
  src?: string;
  name: string;
  wordmark: string;
  aspectClass?: string;
}

export function PortraitPlaceholder({
  src,
  name,
  wordmark,
  aspectClass = "aspect-[4/5]",
}: PortraitPlaceholderProps) {
  const hasImage = Boolean(src && src.trim().length > 0);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [colorLocked, setColorLocked] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const shiftX = useMotionValue(0);
  const shiftY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 200, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 200, damping: 20 });
  const smoothShiftX = useSpring(shiftX, { stiffness: 180, damping: 22 });
  const smoothShiftY = useSpring(shiftY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !hasImage) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(relX * 14);
    tiltX.set(-relY * 14);
    shiftX.set(relX * 12);
    shiftY.set(relY * 10);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    tiltX.set(0);
    tiltY.set(0);
    shiftX.set(0);
    shiftY.set(0);
  };

  const showColor = colorLocked || hovered;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className={`relative overflow-visible ${
        hasImage
          ? "bg-transparent"
          : "overflow-hidden border border-border-strong bg-surface-secondary"
      } ${aspectClass}`}
    >
      {hasImage ? (
        <button
          type="button"
          onClick={() => setColorLocked((prev) => !prev)}
          aria-pressed={colorLocked}
          aria-label={
            colorLocked
              ? "Switch portrait back to monochrome"
              : "Lock portrait in full color"
          }
          className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none"
        >
          {/* Subtle rotating orbital hairline behind the cutout (no box/grid) */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: 360,
                    scale: hovered ? 1.06 : 0.96,
                    opacity: hovered ? 0.5 : 0.22,
                  }
            }
            transition={{
              rotate: { duration: 28, repeat: Infinity, ease: "linear" },
              scale: { type: "spring", stiffness: 220, damping: 24 },
              opacity: { duration: 0.3 },
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/40"
            aria-hidden="true"
          />

          {/* Editorial corner brackets that snap inward on hover */}
          <motion.span
            animate={{
              opacity: hovered ? 0.9 : 0.2,
              x: hovered ? 4 : -4,
              y: hovered ? 4 : -4,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none absolute left-2 top-2 z-20 h-4 w-4 border-l-2 border-t-2 border-ink"
            aria-hidden="true"
          />
          <motion.span
            animate={{
              opacity: hovered ? 0.9 : 0.2,
              x: hovered ? -4 : 4,
              y: hovered ? 4 : -4,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none absolute right-2 top-2 z-20 h-4 w-4 border-r-2 border-t-2 border-ink"
            aria-hidden="true"
          />
          <motion.span
            animate={{
              opacity: hovered ? 0.9 : 0.2,
              x: hovered ? 4 : -4,
              y: hovered ? -4 : 4,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b-2 border-l-2 border-ink"
            aria-hidden="true"
          />
          <motion.span
            animate={{
              opacity: hovered ? 0.9 : 0.2,
              x: hovered ? -4 : 4,
              y: hovered ? -4 : 4,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 border-b-2 border-r-2 border-ink"
            aria-hidden="true"
          />

          {/* Interactive magnetic parallax + 3D tilt + subtle float */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                    x: smoothShiftX,
                    y: smoothShiftY,
                    transformStyle: "preserve-3d",
                  }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="relative z-10 h-full w-full"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-full w-full"
            >
              <Image
                src={src!}
                alt={`${name} editorial portrait`}
                fill
                className={`object-contain object-bottom transition-all duration-500 ${
                  showColor ? "grayscale-0 scale-[1.03]" : "grayscale"
                }`}
                sizes="(max-width: 768px) 100vw, 420px"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Interactive monochrome status pill */}
          <motion.div
            initial={false}
            animate={{
              opacity: hovered || colorLocked ? 1 : 0,
              y: hovered || colorLocked ? 0 : 6,
            }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-border-strong bg-surface/85 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink backdrop-blur-md"
          >
            {colorLocked ? "Color Locked · Click for B&W" : "Click to Lock Color"}
          </motion.div>
        </button>
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-8">
          <div
            className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-6 top-6 h-16 w-16 border border-border-strong"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-12 left-6 h-px w-24 bg-border-strong"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            <span>Portrait Placeholder</span>
            <span>01 / 01</span>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-start">
            <span className="font-serif text-7xl leading-none tracking-tight text-ink sm:text-8xl">
              {wordmark}
            </span>
            <span className="mt-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
              Editorial Monochrome Frame
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-border-subtle pt-4 font-mono text-[11px] text-ink-muted">
            <span>{name}</span>
            <span>Photo to be provided</span>
          </div>
        </div>
      )}
    </div>
  );
}
