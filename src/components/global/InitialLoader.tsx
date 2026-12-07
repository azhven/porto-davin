"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DepLogo } from "@/components/global/DepLogo";

interface InitialLoaderProps {
  wordmark: string;
  fullName: string;
  tagline: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function InitialLoader({
  wordmark,
  fullName,
  tagline,
}: InitialLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => setVisible(false), 120);
      return () => window.clearTimeout(quickTimer);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const durationMs = 950;
    const start = performance.now();
    let rafId = 0;
    let hideTimer = 0;
    let lastPct = -1;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve updated directly on DOM refs (zero React re-renders)
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (pct !== lastPct) {
        lastPct = pct;
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
        }
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hideTimer = window.setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("davin-loader-done"));
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between bg-[#0a0a0a] p-6 text-[#fafafa] sm:p-10 md:p-14"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Subtle monochrome grid background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            aria-hidden="true"
          />

          {/* Top bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400"
          >
            <span>Portfolio — {wordmark}</span>
            <span>Informatics · Undip</span>
          </motion.div>

          {/* Center Editorial Wordmark Reveal */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mb-5"
            >
              <DepLogo className="h-14 w-14 text-[#fafafa] sm:h-16 sm:w-16" />
            </motion.div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="font-serif text-7xl font-bold leading-none tracking-tight sm:text-8xl md:text-9xl"
              >
                {wordmark}
              </motion.div>
            </div>

            <div className="mt-4 overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.14,
                  ease: EDITORIAL_EASE,
                }}
                className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-300 sm:text-sm"
              >
                {fullName}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-3 max-w-md font-serif text-xl italic text-neutral-400 sm:text-2xl"
            >
              “{tagline}”
            </motion.p>
          </div>

          {/* Bottom Progress Hairline + Counter */}
          <div className="relative z-10 space-y-3">
            <div className="flex items-end justify-between font-mono text-xs text-neutral-400">
              <span className="uppercase tracking-[0.2em]">Initializing</span>
              <span
                ref={progressTextRef}
                className="text-2xl font-normal tabular-nums text-[#fafafa] sm:text-3xl"
              >
                000%
              </span>
            </div>

            <div className="h-[1px] w-full overflow-hidden bg-neutral-800">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#fafafa] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
