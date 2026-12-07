"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface AboutSectionLink {
  id: string;
  label: string;
}

interface AboutAnchorNavProps {
  sections: AboutSectionLink[];
}

export function AboutAnchorNav({ sections }: AboutAnchorNavProps) {
  const prefersReducedMotion = useReducedMotion();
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

  const desktopNav = (
    <nav
      aria-label="About page sections"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden justify-center px-4 pb-[env(safe-area-inset-bottom)] lg:flex"
    >
      <motion.div
        ref={containerRef}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 56, scale: 0.86 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : {
                type: "spring",
                stiffness: 320,
                damping: 24,
                mass: 0.85,
                delay: 0.2,
              }
        }
        className="pointer-events-auto inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border-strong bg-surface/92 p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.16)] backdrop-blur-xl dark:bg-surface-elevated/92 dark:shadow-[0_14px_32px_rgba(0,0,0,0.5)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section, idx) => {
          const active = activeId === section.id;

          return (
            <motion.a
              key={section.id}
              ref={(el) => {
                linkRefs.current[section.id] = el;
              }}
              href={`#${section.id}`}
              onClick={(event) => handleSelectSection(event, section.id)}
              aria-current={active ? "location" : undefined}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -1.5, transition: { duration: 0.14, delay: 0 } }
              }
              whileTap={
                prefersReducedMotion
                  ? undefined
                  : { scale: 0.96, transition: { duration: 0.1, delay: 0 } }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : {
                      opacity: { duration: 0.25, delay: 0.28 + idx * 0.045 },
                      y: {
                        type: "spring",
                        stiffness: 400,
                        damping: 26,
                        delay: 0.28 + idx * 0.045,
                      },
                    }
              }
              className={cn(
                "relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "text-ink-inverse"
                  : "text-ink-secondary hover:bg-surface-secondary/70 hover:text-ink",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="about-island-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-ink"
                  aria-hidden="true"
                />
              ) : null}

              <span className="relative z-10">{section.label}</span>
            </motion.a>
          );
        })}
      </motion.div>
    </nav>
  );

  return (
    <>
      {/* Mobile / Tablet: Sticky Top Section Strip (stays cleanly at top so it never collides with bottom nav dock) */}
      <nav
        aria-label="About page sections"
        className="sticky top-0 z-30 border-b border-border-subtle bg-surface/92 backdrop-blur-xl dark:bg-surface-elevated/92 lg:hidden"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-container flex items-center gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section) => {
            const active = activeId === section.id;

            return (
              <a
                key={`mobile-${section.id}`}
                href={`#${section.id}`}
                onClick={(event) => handleSelectSection(event, section.id)}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors",
                  active
                    ? "bg-ink text-ink-inverse"
                    : "bg-surface-secondary/70 text-ink-secondary hover:text-ink",
                )}
              >
                {section.label}
              </a>
            );
          })}
        </motion.div>
      </nav>

      {/* Desktop: Floating Dynamic Island Pill at Bottom */}
      {desktopNav}
    </>
  );
}
