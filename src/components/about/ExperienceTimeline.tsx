"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const [selectedItem, setSelectedItem] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedItem]);

  if (items.length === 0) {
    return (
      <EditorialEmptyState
        eyebrow="Experience Timeline Pending"
        title="Roles, committees, competitions, and training."
        description="Each verified experience entry will appear in this vertical timeline with highlights and expandable detail modals once populated during Content Integration."
      />
    );
  }

  return (
    <>
      <div className="relative space-y-8 border-l border-border-strong pl-6 md:pl-10">
        {items.map((item) => (
          <article key={item.id} className="relative pb-2">
            <span
              className="absolute -left-[29px] top-2 h-2.5 w-2.5 border border-ink bg-surface md:-left-[45px]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
              <span>{item.period}</span>
              <span>·</span>
              <span className="uppercase tracking-wider">{item.category}</span>
            </div>

            <h3 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
              {item.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              {item.organization} — {item.title}
            </p>

            {item.highlights.length > 0 ? (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}

            <motion.button
              type="button"
              onClick={() => setSelectedItem(item)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
              className="group mt-5 inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ink-inverse"
            >
              <span>View Details</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </article>
        ))}
      </div>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {selectedItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.role} at ${selectedItem.organization}`}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-border-strong bg-surface shadow-2xl"
            >
              {/* Top monochrome sweep hairline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: "left center" }}
                className="h-[2px] w-full bg-ink"
                aria-hidden="true"
              />

              <div className="p-6 sm:p-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.06, ease: EDITORIAL_EASE }}
                  className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                      <span>{selectedItem.period}</span>
                      <span>·</span>
                      <span className="uppercase tracking-wider">
                        {selectedItem.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl text-ink">
                      {selectedItem.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-secondary">
                      {selectedItem.organization} — {selectedItem.title}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    onClick={() => setSelectedItem(null)}
                    aria-label="Close experience details"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-ink transition-colors hover:bg-surface-secondary"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                </motion.div>

                <div className="mt-6 space-y-6">
                  {selectedItem.description ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.12,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                        Context &amp; Overview
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {selectedItem.description}
                      </p>
                    </motion.div>
                  ) : null}

                  {selectedItem.highlights.length > 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.16,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                        Key Contributions
                      </p>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary">
                        {selectedItem.highlights.map((bullet, idx) => (
                          <motion.li
                            key={bullet}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: 0.18 + idx * 0.045,
                              ease: EDITORIAL_EASE,
                            }}
                          >
                            {bullet}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
