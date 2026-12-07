"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Sparkles } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { cn } from "@/lib/cn";
import type { CurrentlyExploringData } from "@/types/portfolio";

interface CurrentlyExploringSectionProps {
  index: string;
  data: CurrentlyExploringData;
  maxItems?: number;
}

function isIotTopic(title: string): boolean {
  return /iot|embedded|hardware|esp32/i.test(title);
}

function getTagTargetIndex(tag: string, topicsCount: number): number {
  if (topicsCount < 2) return 0;
  return /python|ml|ai|data|model|learning/i.test(tag) ? 1 : 0;
}

/** Subtle monochrome SVG technical motif — IoT Circuit Trace vs AI Neural Mesh */
function TopicArtwork({
  iot,
  active,
}: {
  iot: boolean;
  active: boolean;
}) {
  if (iot) {
    return (
      <svg
        viewBox="0 0 220 140"
        fill="none"
        className={cn(
          "pointer-events-none absolute -bottom-2 -right-2 h-36 w-52 transition-all duration-500",
          active ? "opacity-30 scale-105" : "opacity-10 scale-100",
        )}
        aria-hidden="true"
      >
        {/* Circuit paths */}
        <path
          d="M 10 95 H 62 L 82 75 H 142 L 160 55 H 208"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M 35 122 H 98 L 118 102 H 185"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path
          d="M 110 75 V 32 H 176"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Microcontroller chip outline */}
        <rect
          x="132"
          y="68"
          width="36"
          height="28"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="62" cy="95" r="3" fill="currentColor" />
        <circle cx="110" cy="32" r="3" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="176" cy="32" r="3" fill="currentColor" />
        <circle cx="208" cy="55" r="3.5" fill="currentColor" />
        <circle cx="185" cy="102" r="3" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      className={cn(
        "pointer-events-none absolute -bottom-2 -right-2 h-36 w-52 transition-all duration-500",
        active ? "opacity-30 scale-105" : "opacity-10 scale-100",
      )}
      aria-hidden="true"
    >
      {/* Neural constellation edges */}
      <path
        d="M 32 98 L 92 48 L 156 64 L 198 34 M 32 98 L 96 112 L 156 64 M 92 48 L 96 112 M 96 112 L 176 116 L 156 64 M 156 64 L 198 92"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="32" cy="98" r="3.5" fill="currentColor" />
      <circle cx="92" cy="48" r="4" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="96" cy="112" r="3.5" fill="currentColor" />
      <circle cx="156" cy="64" r="5" fill="currentColor" />
      <circle cx="198" cy="34" r="3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="176" cy="116" r="3" fill="currentColor" />
      <circle cx="198" cy="92" r="3" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function CurrentlyExploringSection({
  index,
  data,
  maxItems = 2,
}: CurrentlyExploringSectionProps) {
  const topics = data.topics.slice(0, maxItems);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Focus Areas"
            title="Currently"
            italicWord="Exploring"
          />

          {topics.length === 0 && data.additionalTags.length === 0 ? (
            <EditorialEmptyState
              eyebrow="In Progress"
              title="Topics and experiments in progress."
              description="Subjects, research topics, and tools currently being studied will be listed here."
            />
          ) : (
            <div className="space-y-6">
              {/* Kinetic Split-Expand Dual Stage (Single outer container, zero nested cards) */}
              <div className="flex flex-col divide-y divide-border-strong overflow-hidden rounded-[var(--radius-control)] border border-border-strong md:min-h-[290px] md:flex-row md:divide-x md:divide-y-0">
                {topics.map((topic, idx) => {
                  const isActive = idx === activeIdx;
                  const iot = isIotTopic(topic.title);
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      aria-expanded={isActive}
                      className={cn(
                        "group relative flex flex-col justify-between overflow-hidden p-7 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-9",
                        isActive
                          ? "bg-ink text-ink-inverse md:flex-[1.55]"
                          : "bg-surface-elevated text-ink hover:bg-surface-secondary/70 md:flex-[1]",
                      )}
                    >
                      {/* Subtle Custom Monochrome Technical Motif */}
                      <TopicArtwork iot={iot} active={isActive} />

                      {/* Top Status Ledger */}
                      <div className="relative z-10 flex w-full items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                        <span
                          className={cn(
                            "inline-flex items-center gap-2",
                            isActive
                              ? "text-ink-inverse/75"
                              : "text-ink-muted",
                          )}
                        >
                          {iot ? (
                            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Sparkles
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {topic.isPrimary ? "Primary Focus" : "Active Topic"}
                          </span>
                        </span>

                        <span
                          className={cn(
                            isActive
                              ? "text-ink-inverse/80"
                              : "text-ink-secondary",
                          )}
                        >
                          ● {topic.status}
                        </span>
                      </div>

                      {/* Main Content */}
                      <div className="relative z-10 mt-8">
                        <span
                          className={cn(
                            "block font-mono text-xs tracking-[0.2em] transition-opacity",
                            isActive
                              ? "text-ink-inverse/60"
                              : "text-ink-muted",
                          )}
                        >
                          {num}/
                        </span>

                        <h3 className="mt-2 font-serif text-2xl font-semibold leading-[1.3] sm:text-3xl">
                          {topic.title}
                        </h3>

                        <motion.p
                          animate={{ opacity: isActive ? 1 : 0.72 }}
                          transition={{ duration: 0.25 }}
                          className={cn(
                            "mt-3 max-w-[52ch] text-sm leading-relaxed",
                            isActive
                              ? "text-ink-inverse/85"
                              : "text-ink-secondary",
                          )}
                        >
                          {topic.description}
                        </motion.p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Topic Tag Bar (Clicking a tag focuses its matching panel) */}
              {data.additionalTags.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2 pt-1 font-mono text-xs">
                  <span className="mr-1 uppercase tracking-[0.16em] text-ink-muted">
                    Also exploring:
                  </span>
                  {data.additionalTags.map((tag, idx) => {
                    const targetIdx = getTagTargetIndex(tag, topics.length);
                    const matchesActive = targetIdx === activeIdx;

                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2"
                      >
                        {idx > 0 ? (
                          <span
                            className="text-border-strong"
                            aria-hidden="true"
                          >
                            /
                          </span>
                        ) : null}
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(targetIdx)}
                          onClick={() => setActiveIdx(targetIdx)}
                          className={cn(
                            "transition-colors",
                            matchesActive
                              ? "font-semibold text-ink underline decoration-ink underline-offset-4"
                              : "text-ink-muted hover:text-ink",
                          )}
                        >
                          {tag}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ) : null}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
