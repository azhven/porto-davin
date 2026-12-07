"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Compass, FolderKanban, Home, Mail, User } from "lucide-react";
import { cn } from "@/lib/cn";

const DOCK_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: User },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Journey", href: "/journey", icon: Compass },
  { label: "Contact", href: "/contact", icon: Mail },
] as const;

interface TopNotchedDockProps {
  /** "bottom" = dock at top of viewport (notch dips up from bottom edge); "top" = dock at bottom of viewport (notch dips down from top edge) */
  notchEdge?: "bottom" | "top";
}

interface DockMetrics {
  w: number;
  h: number;
  r: number;
  padX: number;
  notchHalf: number;
  notchCtrl: number;
  notchDepth: number;
}

function getMetrics(width: number): DockMetrics {
  const isCompact = width < 420;
  return {
    w: width,
    h: isCompact ? 56 : 60,
    r: isCompact ? 16 : 26,
    padX: isCompact ? 8 : 20,
    notchHalf: isCompact ? 24 : 32,
    notchCtrl: isCompact ? 15 : 20,
    notchDepth: isCompact ? 28 : 30,
  };
}

function buildNotchPath(
  cx: number,
  m: DockMetrics,
  edge: "bottom" | "top",
  inset = 0,
): string {
  const left = inset;
  const right = m.w - inset;
  const top = inset;
  const bottom = m.h - inset;
  const r = Math.max(4, m.r - inset);

  const nl = Math.max(left + r, cx - m.notchHalf);
  const nr = Math.min(right - r, cx + m.notchHalf);
  const clampedCx = Math.min(Math.max(cx, nl + 4), nr - 4);
  const ctrl = Math.min(m.notchCtrl, (nr - nl) * 0.34);

  if (edge === "top") {
    const apexY = top + m.notchDepth - inset * 0.5;
    return [
      `M ${left + r} ${top}`,
      `L ${nl} ${top}`,
      `C ${clampedCx - ctrl} ${top}, ${clampedCx - ctrl} ${apexY}, ${clampedCx} ${apexY}`,
      `C ${clampedCx + ctrl} ${apexY}, ${clampedCx + ctrl} ${top}, ${nr} ${top}`,
      `L ${right - r} ${top}`,
      `A ${r} ${r} 0 0 1 ${right} ${top + r}`,
      `L ${right} ${bottom - r}`,
      `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
      `L ${left + r} ${bottom}`,
      `A ${r} ${r} 0 0 1 ${left} ${bottom - r}`,
      `L ${left} ${top + r}`,
      `A ${r} ${r} 0 0 1 ${left + r} ${top}`,
      "Z",
    ].join(" ");
  }

  const apexY = bottom - m.notchDepth + inset * 0.5;
  return [
    `M ${left + r} ${top}`,
    `L ${right - r} ${top}`,
    `A ${r} ${r} 0 0 1 ${right} ${top + r}`,
    `L ${right} ${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `L ${nr} ${bottom}`,
    `C ${clampedCx + ctrl} ${bottom}, ${clampedCx + ctrl} ${apexY}, ${clampedCx} ${apexY}`,
    `C ${clampedCx - ctrl} ${apexY}, ${clampedCx - ctrl} ${bottom}, ${nl} ${bottom}`,
    `L ${left + r} ${bottom}`,
    `A ${r} ${r} 0 0 1 ${left} ${bottom - r}`,
    `L ${left} ${top + r}`,
    `A ${r} ${r} 0 0 1 ${left + r} ${top}`,
    "Z",
  ].join(" ");
}

function buildNormalizedClipPath(
  cx: number,
  m: DockMetrics,
  edge: "bottom" | "top",
): string {
  const rx = m.r / m.w;
  const ry = m.r / m.h;
  const kx = rx * 0.5523;
  const ky = ry * 0.5523;

  const nlPx = Math.max(m.r, cx - m.notchHalf);
  const nrPx = Math.min(m.w - m.r, cx + m.notchHalf);
  const clampedCxPx = Math.min(Math.max(cx, nlPx + 4), nrPx - 4);
  const ctrlPx = Math.min(m.notchCtrl, (nrPx - nlPx) * 0.34);

  const nCx = clampedCxPx / m.w;
  const nl = nlPx / m.w;
  const nr = nrPx / m.w;
  const nCtrl = ctrlPx / m.w;

  if (edge === "top") {
    const apexY = m.notchDepth / m.h;
    return [
      `M ${rx.toFixed(4)} 0`,
      `L ${nl.toFixed(4)} 0`,
      `C ${(nCx - nCtrl).toFixed(4)} 0, ${(nCx - nCtrl).toFixed(4)} ${apexY.toFixed(4)}, ${nCx.toFixed(4)} ${apexY.toFixed(4)}`,
      `C ${(nCx + nCtrl).toFixed(4)} ${apexY.toFixed(4)}, ${(nCx + nCtrl).toFixed(4)} 0, ${nr.toFixed(4)} 0`,
      `L ${(1 - rx).toFixed(4)} 0`,
      `C ${(1 - rx + kx).toFixed(4)} 0, 1 ${(ry - ky).toFixed(4)}, 1 ${ry.toFixed(4)}`,
      `L 1 ${(1 - ry).toFixed(4)}`,
      `C 1 ${(1 - ry + ky).toFixed(4)}, ${(1 - rx + kx).toFixed(4)} 1, ${(1 - rx).toFixed(4)} 1`,
      `L ${rx.toFixed(4)} 1`,
      `C ${(rx - kx).toFixed(4)} 1, 0 ${(1 - ry + ky).toFixed(4)}, 0 ${(1 - ry).toFixed(4)}`,
      `L 0 ${ry.toFixed(4)}`,
      `C 0 ${(ry - ky).toFixed(4)}, ${(rx - kx).toFixed(4)} 0, ${rx.toFixed(4)} 0`,
      "Z",
    ].join(" ");
  }

  const apexY = (m.h - m.notchDepth) / m.h;
  return [
    `M ${rx.toFixed(4)} 0`,
    `L ${(1 - rx).toFixed(4)} 0`,
    `C ${(1 - rx + kx).toFixed(4)} 0, 1 ${(ry - ky).toFixed(4)}, 1 ${ry.toFixed(4)}`,
    `L 1 ${(1 - ry).toFixed(4)}`,
    `C 1 ${(1 - ry + ky).toFixed(4)}, ${(1 - rx + kx).toFixed(4)} 1, ${(1 - rx).toFixed(4)} 1`,
    `L ${nr.toFixed(4)} 1`,
    `C ${(nCx + nCtrl).toFixed(4)} 1, ${(nCx + nCtrl).toFixed(4)} ${apexY.toFixed(4)}, ${nCx.toFixed(4)} ${apexY.toFixed(4)}`,
    `C ${(nCx - nCtrl).toFixed(4)} ${apexY.toFixed(4)}, ${(nCx - nCtrl).toFixed(4)} 1, ${nl.toFixed(4)} 1`,
    `L ${rx.toFixed(4)} 1`,
    `C ${(rx - kx).toFixed(4)} 1, 0 ${(1 - ry + ky).toFixed(4)}, 0 ${(1 - ry).toFixed(4)}`,
    `L 0 ${ry.toFixed(4)}`,
    `C 0 ${(ry - ky).toFixed(4)}, ${(rx - kx).toFixed(4)} 0, ${rx.toFixed(4)} 0`,
    "Z",
  ].join(" ");
}

export function TopNotchedDock({ notchEdge = "bottom" }: TopNotchedDockProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef<HTMLElement | null>(null);
  const [dockWidth, setDockWidth] = useState(notchEdge === "top" ? 360 : 480);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const clipId = `notched-dock-clip-${notchEdge}`;
  const rimGradId = `notched-dock-rim-${notchEdge}`;
  const hoverLayoutId = `notched-dock-hover-${notchEdge}`;

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 200) setDockWidth(w);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const metrics = getMetrics(dockWidth);
  const isCompact = dockWidth < 420;
  const isTopNotch = notchEdge === "top";
  const innerW = metrics.w - metrics.padX * 2;
  const slotW = innerW / DOCK_ITEMS.length;

  const activeIdx = Math.max(
    0,
    DOCK_ITEMS.findIndex((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    ),
  );

  const targetCx = metrics.padX + activeIdx * slotW + slotW / 2;
  const rawCx = useMotionValue(targetCx);
  const smoothCx = useSpring(rawCx, {
    stiffness: prefersReducedMotion ? 1000 : 340,
    damping: prefersReducedMotion ? 100 : 28,
    mass: 0.75,
  });

  useEffect(() => {
    rawCx.set(targetCx);
  }, [targetCx, rawCx]);

  const strokePath = useTransform(smoothCx, (cx) =>
    buildNotchPath(cx, metrics, notchEdge, 0.75),
  );
  const clipPathD = useTransform(smoothCx, (cx) =>
    buildNormalizedClipPath(cx, metrics, notchEdge),
  );
  const orbLeftPx = useTransform(smoothCx, (cx) => `${cx}px`);

  const ActiveIcon = DOCK_ITEMS[activeIdx]?.icon ?? Home;

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredIdx(null)}
      style={{ height: `${metrics.h}px` }}
      className="relative w-full max-w-[480px] select-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
    >
      {/* Dynamic SVG clipPath synced to the gliding notch spring */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <motion.path d={clipPathD} />
          </clipPath>
        </defs>
      </svg>

      {/* Theme-Aware Frosted Monochrome Glass Shell */}
      <div
        style={{ clipPath: `url(#${clipId})` }}
        className="absolute inset-0 bg-surface/[0.97] backdrop-blur-2xl dark:bg-surface-elevated/[0.97]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-black/[0.04] dark:from-white/[0.08] dark:via-transparent dark:to-black/[0.22]"
          aria-hidden="true"
        />
      </div>

      {/* Crisp Specular Rim Border Following the Undistorted Concave Curve */}
      <svg
        viewBox={`0 0 ${metrics.w} ${metrics.h}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor="currentColor"
              stopOpacity={isTopNotch ? "0.4" : "0.26"}
            />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.18" />
            <stop
              offset="100%"
              stopColor="currentColor"
              stopOpacity={isTopNotch ? "0.26" : "0.38"}
            />
          </linearGradient>
        </defs>
        <motion.path
          d={strokePath}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.35"
          className="text-ink"
        />
      </svg>

      {/* 5 Navigation Slots */}
      <div
        style={{ paddingInline: `${metrics.padX}px` }}
        className="relative z-10 grid h-full grid-cols-5 items-center"
      >
        {DOCK_ITEMS.map((item, idx) => {
          const isActive = idx === activeIdx;
          const isHovered = hoveredIdx === idx;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              className="group relative flex h-full flex-col items-center justify-center focus-visible:outline-none"
            >
              {/* Soft Hover Pill Aura on Inactive Items */}
              {!isActive && isHovered ? (
                <motion.span
                  layoutId={hoverLayoutId}
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="pointer-events-none absolute inset-x-1 inset-y-1.5 rounded-2xl bg-surface-secondary"
                  aria-hidden="true"
                />
              ) : null}

              {isActive ? (
                <motion.span
                  key={`active-label-${item.href}`}
                  initial={{ opacity: 0, y: isTopNotch ? -4 : 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "relative z-10 font-mono font-bold uppercase text-ink",
                    isTopNotch
                      ? isCompact
                        ? "mt-6 text-[9px] tracking-[0.08em]"
                        : "mt-6 text-[10px] tracking-[0.14em]"
                      : isCompact
                        ? "-mt-5 text-[9px] tracking-[0.08em]"
                        : "-mt-6 text-[10px] tracking-[0.14em]",
                  )}
                >
                  {item.label}
                </motion.span>
              ) : (
                <span className="relative z-10 flex flex-col items-center justify-center gap-0.5">
                  <motion.span
                    animate={
                      isHovered
                        ? { y: -3, scale: 1.16, rotate: -6 }
                        : { y: 0, scale: 1, rotate: 0 }
                    }
                    transition={{ type: "spring", stiffness: 440, damping: 20 }}
                    className={cn(
                      "inline-flex transition-colors",
                      isHovered ? "text-ink" : "text-ink-secondary",
                    )}
                  >
                    <Icon
                      className={
                        isCompact ? "h-[16px] w-[16px]" : "h-[18px] w-[18px]"
                      }
                      aria-hidden="true"
                    />
                  </motion.span>
                  <motion.span
                    animate={isHovered ? { y: -1 } : { y: 0 }}
                    transition={{ type: "spring", stiffness: 440, damping: 24 }}
                    className={cn(
                      "font-mono font-medium transition-colors",
                      isCompact
                        ? "text-[9px] tracking-[0.01em]"
                        : "text-[10px] tracking-[0.04em]",
                      isHovered ? "text-ink" : "text-ink-secondary",
                    )}
                  >
                    {item.label}
                  </motion.span>
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Gliding Circular Active Orb Seated Inside the Moving Concave Notch */}
      <motion.div
        style={{ left: orbLeftPx }}
        className={cn(
          "pointer-events-none absolute z-20 -translate-x-1/2",
          isTopNotch
            ? isCompact
              ? "-top-[14px]"
              : "-top-[17px]"
            : isCompact
              ? "-bottom-[14px]"
              : "-bottom-[17px]",
        )}
      >
        <motion.div
          key={DOCK_ITEMS[activeIdx]?.href}
          initial={prefersReducedMotion ? false : { scale: 0.78, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className={cn(
            "relative flex items-center justify-center rounded-full border border-ink bg-ink text-ink-inverse shadow-[0_8px_20px_rgba(0,0,0,0.28)]",
            isCompact ? "h-[36px] w-[36px]" : "h-[40px] w-[40px]",
          )}
        >
          <span
            className="pointer-events-none absolute inset-[2px] rounded-full border border-ink-inverse/25"
            aria-hidden="true"
          />
          <ActiveIcon
            className={isCompact ? "h-[16px] w-[16px]" : "h-[18px] w-[18px]"}
            aria-hidden="true"
          />
        </motion.div>
      </motion.div>
    </nav>
  );
}
