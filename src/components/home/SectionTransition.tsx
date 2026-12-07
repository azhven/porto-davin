"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionTransitionProps {
  children: ReactNode;
  surfaceClass: string;
  sectionIndex?: number;
  isFirst?: boolean;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectionTransition({
  children,
  surfaceClass,
  sectionIndex = 0,
  isFirst = false,
}: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (isFirst) {
    return (
      <div style={{ zIndex: 1 }} className={`relative pb-8 ${surfaceClass}`}>
        {children}
      </div>
    );
  }

  const sheetClass = `relative -mt-6 w-full max-w-full overflow-x-clip rounded-t-3xl md:rounded-t-[32px] pb-8 pt-2 shadow-[0_-12px_32px_-16px_rgba(0,0,0,0.28)] ${surfaceClass}`;

  if (prefersReducedMotion) {
    return (
      <div style={{ zIndex: sectionIndex + 1 }} className={sheetClass}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      style={{ zIndex: sectionIndex + 1 }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      className={sheetClass}
    >
      {children}
    </motion.div>
  );
}
