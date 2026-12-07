"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  FolderKanban,
  Home,
  Mail,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

export const ORBITAL_ITEMS = [
  { index: "00", label: "HOME", shortLabel: "Home", href: "/", icon: Home, angle: -64 },
  { index: "01", label: "ABOUT", shortLabel: "About", href: "/about", icon: User, angle: -32 },
  { index: "02", label: "PROJECTS", shortLabel: "Projects", href: "/projects", icon: FolderKanban, angle: 0 },
  { index: "03", label: "JOURNEY", shortLabel: "Journey", href: "/journey", icon: Compass, angle: 32 },
  { index: "04", label: "CONTACT", shortLabel: "Contact", href: "/contact", icon: Mail, angle: 64 },
] as const;

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface OrbitalRadialNavProps {
  visible: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function toPoint(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.round(Math.cos(rad) * radius),
    y: Math.round(Math.sin(rad) * radius),
  };
}

export function OrbitalRadialNav({
  visible,
  open,
  onOpenChange,
}: OrbitalRadialNavProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const showAnchor = visible || open;
  const radius = isCompact ? 114 : 154;
  const currentRouteItem =
    ORBITAL_ITEMS.find((item) => isRouteActive(item.href)) ?? ORBITAL_ITEMS[0];
  const activeItem =
    ORBITAL_ITEMS.find((item) => item.href === hoveredHref) ?? currentRouteItem;
  const rayTarget = toPoint(activeItem.angle, radius);

  return (
    <>
      {/* Subtle Dismiss Backdrop when Open */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="orbital-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 z-[58] bg-surface/55 backdrop-blur-[3px]"
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      {/* Fixed Left-Edge Orbital Anchor (appears smoothly on scroll or when opened) */}
      <AnimatePresence>
        {showAnchor ? (
          <motion.div
            key="orbital-anchor"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -24, scale: 0.85 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -24, scale: 0.85 }
            }
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="pointer-events-none fixed left-3.5 top-1/2 z-[65] -translate-y-1/2 sm:left-6"
            role="navigation"
            aria-label="Quick orbital navigation"
          >
            <div className="relative flex items-center justify-center">
              {/* SVG Dashed Orbital Track & Dynamic Active Connecting Ray */}
              <AnimatePresence>
                {open ? (
                  <motion.svg
                    key="orbital-geometry"
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.82 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    width={radius * 2 + 40}
                    height={radius * 2 + 40}
                    viewBox={`${-(radius + 20)} ${-(radius + 20)} ${radius * 2 + 40} ${radius * 2 + 40}`}
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
                    aria-hidden="true"
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={radius}
                      fill="none"
                      className="stroke-border-strong"
                      strokeWidth={1.25}
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={Math.round(radius * 0.64)}
                      fill="none"
                      className="stroke-border-subtle"
                      strokeWidth={1}
                    />
                    <motion.line
                      x1={0}
                      y1={0}
                      animate={{ x2: rayTarget.x, y2: rayTarget.y }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 28,
                      }}
                      className="stroke-ink"
                      strokeWidth={1.35}
                      strokeDasharray="4 5"
                      strokeOpacity={0.75}
                    />
                  </motion.svg>
                ) : null}
              </AnimatePresence>

              {/* Radial Arc Navigation Nodes */}
              <AnimatePresence>
                {open
                  ? ORBITAL_ITEMS.map((item, idx) => {
                      const { x, y } = toPoint(item.angle, radius);
                      const active = isRouteActive(item.href);
                      const highlighted =
                        hoveredHref === item.href || (!hoveredHref && active);
                      const Icon = item.icon;

                      return (
                        <motion.div
                          key={item.href}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0, x, y }
                              : { opacity: 0, x: 0, y: 0, scale: 0.5 }
                          }
                          animate={{ opacity: 1, x, y, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 0, y: 0, scale: 0.5 }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.15 }
                              : {
                                  type: "spring",
                                  stiffness: 360,
                                  damping: 26,
                                  delay: idx * 0.035,
                                }
                          }
                          className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <Link
                            href={item.href}
                            onClick={() => onOpenChange(false)}
                            onMouseEnter={() => setHoveredHref(item.href)}
                            onMouseLeave={() => setHoveredHref(null)}
                            onFocus={() => setHoveredHref(item.href)}
                            onBlur={() => setHoveredHref(null)}
                            aria-current={active ? "page" : undefined}
                            className="group relative flex items-center"
                          >
                            <span
                              className={cn(
                                "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 sm:h-12 sm:w-12",
                                highlighted
                                  ? "scale-110 border-ink bg-ink text-ink-inverse shadow-lg"
                                  : "border-border-strong bg-surface-elevated/95 text-ink shadow-sm hover:border-ink hover:bg-ink hover:text-ink-inverse",
                              )}
                            >
                              <Icon
                                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                                aria-hidden="true"
                              />
                            </span>

                            <span
                              className={cn(
                                "absolute left-[calc(100%+12px)] top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 font-mono text-xs tracking-[0.12em] shadow-sm transition-all duration-200",
                                highlighted
                                  ? "translate-x-1 border-ink bg-ink text-ink-inverse shadow-md"
                                  : "border-border-strong bg-surface-elevated/95 text-ink group-hover:translate-x-1 group-hover:border-ink",
                              )}
                            >
                              <span
                                className={cn(
                                  "font-semibold",
                                  highlighted
                                    ? "text-ink-inverse/75"
                                    : "text-ink-muted",
                                )}
                              >
                                {item.index}
                              </span>
                              <span className="font-medium">{item.label}</span>
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })
                  : null}
              </AnimatePresence>

              {/* Center Floating Trigger Orb */}
              <motion.button
                type="button"
                onClick={() => {
                  onOpenChange(!open);
                  setHoveredHref(null);
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                aria-label={
                  open ? "Close quick navigation" : "Open quick navigation"
                }
                aria-expanded={open}
                className={cn(
                  "pointer-events-auto group relative flex h-12 w-12 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-colors duration-200 sm:h-14 sm:w-14",
                  open
                    ? "border-ink bg-ink text-ink-inverse"
                    : "border-ink/80 bg-surface-elevated/95 text-ink hover:bg-ink hover:text-ink-inverse",
                )}
              >
                <svg
                  viewBox="0 0 64 64"
                  className={cn(
                    "pointer-events-none absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] transition-transform duration-500",
                    open ? "rotate-90" : "group-hover:rotate-45",
                  )}
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="29"
                    fill="none"
                    className="stroke-ink/45"
                    strokeWidth="1.25"
                    strokeDasharray="24 14 8 14"
                  />
                </svg>

                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="icon-close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="icon-orbital"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="grid grid-cols-2 gap-1"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Clear micro-label on hover when collapsed */}
                {!open ? (
                  <span className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 translate-x-0 whitespace-nowrap rounded-full border border-border-strong bg-surface-elevated/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink opacity-0 shadow-sm transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 sm:inline-block">
                    {currentRouteItem.index} · Menu
                  </span>
                ) : null}
              </motion.button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
