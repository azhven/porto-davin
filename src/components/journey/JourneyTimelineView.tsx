"use client";

import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDownUp,
  BookOpen,
  CalendarRange,
  Cpu,
  GraduationCap,
  Layers,
  Trophy,
} from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { cn } from "@/lib/cn";
import type { JourneyItem, JourneyItemType } from "@/types/portfolio";

interface JourneyTimelineViewProps {
  items: JourneyItem[];
}

type FilterType = "All" | JourneyItemType;

const FILTER_OPTIONS: FilterType[] = [
  "All",
  "Academic Milestone",
  "Exploration",
  "Competition",
  "Training",
  "Course",
  "Certification",
  "Bootcamp",
];

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function TypeIcon({
  type,
  className,
}: {
  type: JourneyItemType;
  className?: string;
}) {
  switch (type) {
    case "Academic Milestone":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "Competition":
      return <Trophy className={className} aria-hidden="true" />;
    case "Exploration":
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}

function extractYear(dateStr: string): string {
  const matches = dateStr.match(/\b(20\d{2})\b/g);
  return matches ? matches[matches.length - 1] : "";
}

export function JourneyTimelineView({ items }: JourneyTimelineViewProps) {
  const [selectedType, setSelectedType] = useState<FilterType>("All");
  const [newestFirst, setNewestFirst] = useState(true);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const orderedItems = useMemo(
    () => (newestFirst ? [...items].reverse() : items),
    [items, newestFirst],
  );

  const filteredItems = useMemo(() => {
    if (selectedType === "All") return orderedItems;
    return orderedItems.filter((item) => item.type === selectedType);
  }, [orderedItems, selectedType]);

  const counts = useMemo(() => {
    const map: Partial<Record<FilterType, number>> = {
      All: items.length,
    };
    for (const item of items) {
      map[item.type] = (map[item.type] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const yearSpan = useMemo(() => {
    const years = items
      .map((item) => extractYear(item.date))
      .filter(Boolean)
      .sort();
    if (years.length === 0) return "—";
    if (years[0] === years[years.length - 1]) return years[0];
    return `${years[0]} — ${years[years.length - 1]}`;
  }, [items]);

  if (items.length === 0) {
    return (
      <EditorialEmptyState
        eyebrow="Timeline"
        title="Milestones coming soon."
        description="Courses, certifications, bootcamps, competitions, and academic milestones will be added here."
        actionLabel="View About & Education"
        actionHref="/about"
      />
    );
  }

  return (
    <div className="space-y-10">
      {/* Sticky Editorial Control Dock: Normal flow on mobile, sticky on desktop */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-border-strong bg-surface-elevated/95 p-2 shadow-sm backdrop-blur-md lg:sticky lg:top-24 lg:z-20 lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Filter journey milestones by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedType === option;
            const count = counts[option] ?? 0;
            if (option !== "All" && count === 0) return null;

            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedType(option)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors sm:gap-2 sm:px-3 sm:py-2 sm:text-xs",
                  active
                    ? "text-ink-inverse"
                    : "text-ink-secondary hover:bg-surface-secondary/70 hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="journey-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-ink"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {option === "All" ? (
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <TypeIcon type={option} className="h-3.5 w-3.5" />
                  )}
                  <span className="font-medium">{option}</span>
                </span>
                <span
                  className={cn(
                    "relative z-10 rounded px-1.5 py-0.5 text-[10px] tabular-nums",
                    active
                      ? "bg-ink-inverse/15 text-ink-inverse"
                      : "bg-surface-secondary text-ink-muted",
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-2 lg:border-l lg:border-t-0 lg:pl-3 lg:pt-0">
          <div className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-ink-muted">
            <CalendarRange className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            <span className="tabular-nums text-ink">{yearSpan}</span>
          </div>

          <button
            type="button"
            onClick={() => setNewestFirst((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-surface-secondary/80 px-3 py-2 font-mono text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-ink-inverse"
          >
            <motion.span
              animate={{ rotate: newestFirst ? 0 : 180 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="inline-flex"
            >
              <ArrowDownUp className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
            <span>{newestFirst ? "Newest" : "Oldest"}</span>
          </button>
        </div>
      </div>

      {/* Classic Vertical Timeline + Clean Single-Layer Milestone Cards */}
      <div ref={timelineRef} className="relative pl-9 sm:pl-11 md:pl-14">
        {/* Static Track Spine */}
        <div
          className="absolute bottom-2 left-3 top-2 w-px bg-border-strong"
          aria-hidden="true"
        />

        {/* Scroll Progress Spine */}
        {!prefersReducedMotion ? (
          <motion.div
            style={{ scaleY: spineScaleY, transformOrigin: "top center" }}
            className="absolute bottom-2 left-3 top-2 w-[2px] -translate-x-[0.5px] bg-ink"
            aria-hidden="true"
          />
        ) : null}

        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const year = extractYear(item.date);
              const prevYear =
                idx > 0 ? extractYear(filteredItems[idx - 1].date) : "";
              const showYearMarker = year && year !== prevYear;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.03, 0.18),
                    ease: EDITORIAL_EASE,
                  }}
                  className="relative"
                >
                  {showYearMarker ? (
                    <div className="mb-4 flex items-center gap-3">
                      <span className="font-serif text-xl font-bold tracking-tight text-ink">
                        {year}
                      </span>
                      <span
                        className="h-px flex-1 bg-border-subtle"
                        aria-hidden="true"
                      />
                    </div>
                  ) : null}

                  <article className="relative rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-6 transition-colors hover:border-ink/70 md:p-8">
                    <span
                      className="absolute -left-[36px] top-6 flex h-6 w-6 items-center justify-center rounded-[2px] border border-ink bg-surface text-ink sm:-left-[44px] md:-left-[56px]"
                      aria-hidden="true"
                    >
                      <TypeIcon type={item.type} className="h-3.5 w-3.5" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 font-mono text-xs text-ink-muted">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-medium text-ink">
                          {item.date}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase tracking-[0.14em]">
                          {item.type}
                        </span>
                      </div>
                      {item.organization ? (
                        <span className="text-ink-secondary">
                          {item.organization}
                        </span>
                      ) : null}
                    </div>

                    <h2 className="mt-4 font-serif text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl sm:leading-[1.32]">
                      {item.title}
                    </h2>

                    <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {item.summary}
                    </p>

                    {item.takeaways && item.takeaways.length > 0 ? (
                      <ul className="mt-4 max-w-[62ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
                        {item.takeaways.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.tags && item.tags.length > 0 ? (
                      <p className="mt-5 border-t border-border-subtle pt-4 font-mono text-xs text-ink-muted">
                        {item.tags.join("  ·  ")}
                      </p>
                    ) : null}
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
