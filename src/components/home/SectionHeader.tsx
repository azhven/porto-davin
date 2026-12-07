"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  actionLabel?: string;
  actionHref?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicWord,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(headerRef, { once: true, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();
  const titleWords = title.split(" ");

  const shown = Boolean(prefersReducedMotion || inView);

  return (
    <div
      ref={headerRef}
      className="mb-10 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end"
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <motion.span
          initial={false}
          animate={shown ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="font-mono text-xs text-ink-muted"
        >
          {index}/
        </motion.span>

        <h2 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 font-serif text-3xl font-semibold leading-none tracking-tight text-ink sm:text-5xl">
          {titleWords.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
              <motion.span
                initial={false}
                animate={
                  shown ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
                }
                transition={{
                  duration: 0.48,
                  delay: 0.05 + idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}

          {italicWord ? (
            <span className="inline-block overflow-hidden">
              <motion.span
                initial={false}
                animate={
                  shown ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.08 + titleWords.length * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="inline-block bg-ink px-2.5 py-0.5 text-ink-inverse"
              >
                {italicWord}
              </motion.span>
            </span>
          ) : null}
        </h2>
      </div>

      <div className="flex items-center gap-5">
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted md:inline">
          {eyebrow}
        </span>

        {actionLabel && actionHref ? (
          <motion.div
            initial={false}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EDITORIAL_EASE }}
          >
            <Link
              href={actionHref}
              className="group relative inline-flex items-center gap-1.5 py-1 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-ink"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
