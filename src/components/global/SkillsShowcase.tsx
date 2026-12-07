"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TechLogo } from "@/components/global/TechLogo";
import { cn } from "@/lib/cn";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsShowcaseProps {
  categories: SkillCategory[];
  layoutIdPrefix: string;
  showDescriptions?: boolean;
  showMarquee?: boolean;
}

export function SkillsShowcase({
  categories,
  layoutIdPrefix,
  showDescriptions = false,
  showMarquee = true,
}: SkillsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    showDescriptions ? (categories[0]?.category ?? "") : "All",
  );
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const allSkills = useMemo(
    () =>
      categories.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          category: group.category,
        })),
      ),
    [categories],
  );

  const activeGroup = useMemo(
    () =>
      categories.find((group) => group.category === selectedCategory) ??
      categories[0],
    [categories, selectedCategory],
  );

  const visibleSkills = activeGroup?.items ?? [];

  const midpoint = Math.ceil(allSkills.length / 2);
  const rowA = allSkills.slice(0, midpoint);
  const rowB = allSkills.slice(midpoint);

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Category Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter skills by category"
      >
        {!showDescriptions ? (
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "relative rounded-[var(--radius-control)] border px-3 py-1.5 font-mono text-xs transition-colors",
              selectedCategory === "All"
                ? "border-ink text-ink-inverse"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink",
            )}
          >
            {selectedCategory === "All" ? (
              <motion.span
                layoutId={`${layoutIdPrefix}-tab`}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 bg-ink"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">All</span>
          </button>
        ) : null}

        {categories.map((group) => {
          const active = selectedCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(group.category);
                setActiveCardIndex(null);
              }}
              className={cn(
                "relative rounded-[var(--radius-control)] border px-3 py-1.5 font-mono text-xs transition-colors",
                active
                  ? "border-ink text-ink-inverse"
                  : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink",
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`${layoutIdPrefix}-tab`}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-ink"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{group.category}</span>
            </button>
          );
        })}
      </div>

      {/* Home (Option B): Dual-Row Moving Tech Logo Marquee */}
      {showMarquee && allSkills.length > 0 ? (
        <div className="w-full max-w-full space-y-3 overflow-hidden border-y border-border-subtle py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="group flex w-max">
            <div className="animate-marquee-left flex shrink-0 items-center gap-3 pr-3 group-hover:[animation-play-state:paused]">
              {[...rowA, ...rowA].map((skill, idx) => {
                const highlighted =
                  selectedCategory === "All" ||
                  skill.category === selectedCategory;
                return (
                  <button
                    key={`rowA-${skill.name}-${idx}`}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(
                        selectedCategory === skill.category
                          ? "All"
                          : skill.category,
                      )
                    }
                    className={cn(
                      "inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border px-4 py-2 text-xs font-medium transition-all",
                      highlighted
                        ? "border-border-strong bg-surface text-ink opacity-100 hover:border-ink hover:bg-ink hover:text-ink-inverse"
                        : "border-border-subtle bg-surface text-ink-muted opacity-35 hover:opacity-80",
                    )}
                  >
                    <TechLogo name={skill.name} className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap">{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {rowB.length > 0 ? (
            <div className="group flex w-max">
              <div className="animate-marquee-right flex shrink-0 items-center gap-3 pr-3 group-hover:[animation-play-state:paused]">
                {[...rowB, ...rowB].map((skill, idx) => {
                  const highlighted =
                    selectedCategory === "All" ||
                    skill.category === selectedCategory;
                  return (
                    <button
                      key={`rowB-${skill.name}-${idx}`}
                      type="button"
                      onClick={() =>
                        setSelectedCategory(
                          selectedCategory === skill.category
                            ? "All"
                            : skill.category,
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border px-4 py-2 text-xs font-medium transition-all",
                        highlighted
                          ? "border-border-strong bg-surface-elevated text-ink opacity-100 hover:border-ink hover:bg-ink hover:text-ink-inverse"
                          : "border-border-subtle bg-surface-elevated text-ink-muted opacity-35 hover:opacity-80",
                      )}
                    >
                      <TechLogo name={skill.name} className="h-4 w-4 shrink-0" />
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Hover/Tap-to-Reveal Editorial Skill Cards on About Page */}
      {showDescriptions ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            <span>{selectedCategory}</span>
            <span>
              {String(visibleSkills.length).padStart(2, "0")} Items — Hover or
              Tap to Reveal
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleSkills.map((skill, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isRevealed = activeCardIndex === idx;

              return (
                <motion.button
                  key={`${selectedCategory}-${skill.name}`}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    duration: 0.25,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveCardIndex(idx)}
                  onMouseLeave={() => setActiveCardIndex(null)}
                  onFocus={() => setActiveCardIndex(idx)}
                  onBlur={() => setActiveCardIndex(null)}
                  onClick={() =>
                    setActiveCardIndex((prev) => (prev === idx ? null : idx))
                  }
                  aria-expanded={isRevealed}
                  className={cn(
                    "group relative flex min-h-[250px] flex-col justify-between overflow-hidden border p-5 text-left transition-colors duration-300",
                    idx % 2 === 1 && "xl:mt-5",
                    isRevealed
                      ? "border-ink bg-surface-elevated shadow-xl"
                      : "border-border-subtle bg-surface hover:border-ink",
                  )}
                >
                  {/* Top metadata row */}
                  <div className="relative z-10 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    <span className="truncate pr-2">{selectedCategory}</span>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        isRevealed ? "bg-ink" : "bg-border-strong",
                      )}
                    />
                  </div>

                  {/* Center Stage: Index Number at rest -> Tech Logo + Description on hover/tap */}
                  <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center py-4 text-center">
                    {/* Resting giant index number */}
                    <div
                      className={cn(
                        "transition-all duration-300",
                        isRevealed
                          ? "pointer-events-none scale-75 opacity-0"
                          : "scale-100 opacity-100",
                      )}
                    >
                      <span className="font-serif text-6xl font-bold leading-none tracking-tight text-ink/20">
                        {num}
                      </span>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        • Tap or Hover to Reveal
                      </p>
                    </div>

                    {/* Revealed Logo + Orbital Ring + Description */}
                    <div
                      className={cn(
                        "absolute inset-0 flex flex-col items-center justify-center transition-all duration-300",
                        isRevealed
                          ? "scale-100 opacity-100"
                          : "pointer-events-none scale-90 opacity-0",
                      )}
                    >
                      <div className="relative flex h-16 w-16 items-center justify-center">
                        <span
                          className="animate-ambient-spin absolute inset-0 rounded-full border border-dashed border-ink/40"
                          aria-hidden="true"
                        />
                        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ink bg-ink text-ink-inverse">
                          <TechLogo name={skill.name} className="h-5 w-5" />
                        </div>
                      </div>

                      {skill.description ? (
                        <p className="mt-3 line-clamp-3 text-[11px] leading-relaxed text-ink-secondary">
                          {skill.description}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Bottom Name + Number Footer */}
                  <div className="relative z-10 flex w-full items-baseline justify-between gap-2 border-t border-border-subtle pt-3">
                    <h3 className="truncate text-sm font-medium text-ink">
                      {skill.name}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                      {num}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
