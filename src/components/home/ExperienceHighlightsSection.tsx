"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { cn } from "@/lib/cn";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceHighlightsSectionProps {
  index: string;
  items: ExperienceItem[];
  maxItems?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceHighlightsSection({
  index,
  items,
  maxItems = 3,
}: ExperienceHighlightsSectionProps) {
  const highlights = (
    items.some((item) => item.featured)
      ? items.filter((item) => item.featured)
      : items
  ).slice(0, maxItems);

  const [activeIdx, setActiveIdx] = useState(0);
  const selected = highlights[activeIdx] ?? highlights[0];

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Roles & Activities"
            title="Experience"
            italicWord="Highlights"
            actionLabel="Full Timeline"
            actionHref="/about#experience"
          />

          {highlights.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Experience"
              title="Organizations, committees, and academic roles."
              description="Roles across organizations, committees, practicums, and training will be listed here."
              actionLabel="View Experience"
              actionHref="/about#experience"
            />
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: Interactive Selector Cards (No nested inner boxes) */}
              <div
                className="min-w-0 space-y-3 lg:col-span-5"
                role="tablist"
                aria-label="Select highlighted experience"
              >
                {highlights.map((item, idx) => {
                  const active = idx === activeIdx;
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={cn(
                        "group relative flex w-full items-start gap-4 rounded-[var(--radius-control)] border p-4 text-left transition-colors",
                        active
                          ? "border-ink bg-surface-elevated"
                          : "border-border-strong bg-surface hover:border-ink/60 hover:bg-surface-elevated/60",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="home-exp-active-bar"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-ink"
                          aria-hidden="true"
                        />
                      ) : null}

                      <span
                        className={cn(
                          "mt-0.5 shrink-0 font-mono text-xs tracking-wider transition-colors",
                          active
                            ? "font-semibold text-ink"
                            : "text-ink-muted group-hover:text-ink",
                        )}
                      >
                        {num}/
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          <span>{item.category}</span>
                          <span>·</span>
                          <span>{item.period}</span>
                        </div>
                        <p className="mt-1.5 text-base font-medium leading-snug text-ink">
                          {item.role}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-ink-secondary">
                          {item.organization}
                        </p>
                      </div>

                      <ArrowRight
                        className={cn(
                          "mt-1 h-4 w-4 shrink-0 transition-transform duration-200",
                          active
                            ? "translate-x-0.5 text-ink"
                            : "text-ink-muted opacity-0 group-hover:opacity-100",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Single Focal Spotlight Detail Panel */}
              {selected ? (
                <div className="min-w-0 rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 sm:p-8 lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selected.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4 font-mono text-xs text-ink-muted">
                        <span className="uppercase tracking-[0.16em] text-ink">
                          {selected.category}
                        </span>
                        <span>{selected.period}</span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl sm:leading-[1.32]">
                        {selected.role}
                      </h3>
                      <p className="mt-1.5 max-w-[60ch] text-sm font-medium leading-relaxed text-ink-secondary">
                        {selected.organization} — {selected.title}
                      </p>

                      {selected.description ? (
                        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-ink-secondary">
                          {selected.description}
                        </p>
                      ) : null}

                      {selected.highlights.length > 0 ? (
                        <div className="mt-5 border-t border-border-subtle pt-5">
                          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                            Key Contributions
                          </p>
                          <ul className="mt-3 max-w-[60ch] list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary">
                            {selected.highlights.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <div className="mt-6 flex items-center justify-end border-t border-border-subtle pt-4">
                        <Link
                          href="/about#experience"
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4 transition-opacity hover:opacity-75"
                        >
                          <span>See All Experiences</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
