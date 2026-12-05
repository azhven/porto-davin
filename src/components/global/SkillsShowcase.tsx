"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
    <div className="space-y-6">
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
              onClick={() => setSelectedCategory(group.category)}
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
        <div className="space-y-3 overflow-hidden border-y border-border-subtle py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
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

      {/* Detailed Cards on About Page only */}
      {showDescriptions ? (
        <div className="grid gap-3 md:grid-cols-2">
          {visibleSkills.map((skill, idx) => (
            <motion.article
              key={`${selectedCategory}-${skill.name}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: idx * 0.03,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group border border-border-subtle bg-surface p-4 transition-colors hover:border-ink"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-ink-inverse">
                  <TechLogo name={skill.name} className="h-4 w-4" />
                </div>

                <h3 className="text-sm font-medium leading-snug text-ink">
                  {skill.name}
                </h3>
              </div>

              {skill.description ? (
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {skill.description}
                </p>
              ) : null}

              {skill.projectSlugs && skill.projectSlugs.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-border-subtle pt-2.5">
                  {skill.projectSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/projects/${slug}`}
                      className="inline-flex items-center gap-0.5 font-mono text-[11px] text-ink-muted underline underline-offset-4 hover:text-ink"
                    >
                      <span>{slug}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
