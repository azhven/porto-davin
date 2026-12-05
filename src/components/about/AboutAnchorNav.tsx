"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface AboutSectionLink {
  id: string;
  label: string;
}

interface AboutAnchorNavProps {
  sections: AboutSectionLink[];
}

export function AboutAnchorNav({ sections }: AboutAnchorNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lockedTargetRef = useRef<string | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedTargetRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEnd = () => {
      lockedTargetRef.current = null;
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
    };

    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", handleScrollEnd);
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
    };
  }, [sections]);

  useEffect(() => {
    const container = containerRef.current;
    const activeEl = linkRefs.current[activeId];
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const offsetLeft =
      elRect.left -
      containerRect.left +
      container.scrollLeft -
      containerRect.width / 2 +
      elRect.width / 2;

    container.scrollTo({
      left: Math.max(0, offsetLeft),
      behavior: "smooth",
    });
  }, [activeId]);

  const handleSelectSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    lockedTargetRef.current = sectionId;
    setActiveId(sectionId);

    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      lockedTargetRef.current = null;
      unlockTimerRef.current = null;
    }, 950);

    window.history.replaceState(null, "", `#${sectionId}`);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="About page sections"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
    >
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border-strong/80 bg-surface/85 p-1.5 shadow-lg backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section) => {
          const active = activeId === section.id;

          return (
            <a
              key={section.id}
              ref={(el) => {
                linkRefs.current[section.id] = el;
              }}
              href={`#${section.id}`}
              onClick={(event) => handleSelectSection(event, section.id)}
              aria-current={active ? "location" : undefined}
              className={cn(
                "relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "text-ink-inverse"
                  : "text-ink-secondary hover:bg-surface-secondary/60 hover:text-ink",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="about-island-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-ink"
                  aria-hidden="true"
                />
              ) : null}

              <span className="relative z-10">{section.label}</span>
            </a>
          );
        })}
      </motion.div>
    </nav>
  );
}
