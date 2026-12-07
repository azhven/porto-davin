"use client";

import { useEffect, useState } from "react";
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

const W = 480;
const H = 60;
const R = 26;
const PAD_X = 20; // Keeps leftmost & rightmost notch shoulders smoothly away from pill ends
const INNER_W = W - PAD_X * 2; // 440px
const SLOT_W = INNER_W / DOCK_ITEMS.length; // 88px -> centers: 64, 152, 240, 328, 416
const NOTCH_HALF = 32;
const NOTCH_CTRL = 20;
const NOTCH_APEX_Y = 30;

function buildBottomNotchPath(cx: number, inset = 0): string {
  const left = inset;
  const right = W - inset;
  const top = inset;
  const bottom = H - inset;
  const r = Math.max(4, R - inset);
  const apexY = NOTCH_APEX_Y - inset * 0.5;

  const nl = Math.max(left + r, cx - NOTCH_HALF);
  const nr = Math.min(right - r, cx + NOTCH_HALF);

  return [
    `M ${left + r} ${top}`,
    `L ${right - r} ${top}`,
    `A ${r} ${r} 0 0 1 ${right} ${top + r}`,
    `L ${right} ${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `L ${nr} ${bottom}`,
    `C ${cx + NOTCH_CTRL} ${bottom}, ${cx + NOTCH_CTRL} ${apexY}, ${cx} ${apexY}`,
    `C ${cx - NOTCH_CTRL} ${apexY}, ${cx - NOTCH_CTRL} ${bottom}, ${nl} ${bottom}`,
    `L ${left + r} ${bottom}`,
    `A ${r} ${r} 0 0 1 ${left} ${bottom - r}`,
    `L ${left} ${top + r}`,
    `A ${r} ${r} 0 0 1 ${left + r} ${top}`,
    "Z",
  ].join(" ");
}

function buildNormalizedClipPath(cx: number): string {
  const rx = R / W;
  const ry = R / H;
  const kx = rx * 0.5523;
  const ky = ry * 0.5523;

  const nCx = cx / W;
  const nl = Math.max(rx, (cx - NOTCH_HALF) / W);
  const nr = Math.min(1 - rx, (cx + NOTCH_HALF) / W);
  const nCtrl = NOTCH_CTRL / W;
  const apexY = NOTCH_APEX_Y / H;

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

export function TopNotchedDock() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeIdx = Math.max(
    0,
    DOCK_ITEMS.findIndex((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    ),
  );

  const targetCx = PAD_X + activeIdx * SLOT_W + SLOT_W / 2;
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
    buildBottomNotchPath(cx, 0.75),
  );
  const clipPathD = useTransform(smoothCx, (cx) => buildNormalizedClipPath(cx));
  const orbLeftPercent = useTransform(smoothCx, (cx) => `${(cx / W) * 100}%`);

  const ActiveIcon = DOCK_ITEMS[activeIdx]?.icon ?? Home;

  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredIdx(null)}
      className="relative h-[60px] w-full max-w-[480px] select-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
    >
      {/* Dynamic SVG clipPath synced to the gliding notch spring */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="top-notched-dock-clip" clipPathUnits="objectBoundingBox">
            <motion.path d={clipPathD} />
          </clipPath>
        </defs>
      </svg>

      {/* Theme-Aware Frosted Monochrome Glass Shell */}
      <div
        style={{ clipPath: "url(#top-notched-dock-clip)" }}
        className="absolute inset-0 bg-surface/92 backdrop-blur-xl dark:bg-surface-elevated/92"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-black/[0.04] dark:from-white/[0.08] dark:via-transparent dark:to-black/[0.22]"
          aria-hidden="true"
        />
      </div>

      {/* Crisp Specular Rim Border Following the Gliding Concave Curve */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="top-dock-rim-grad"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.26" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.18" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <motion.path
          d={strokePath}
          fill="none"
          stroke="url(#top-dock-rim-grad)"
          strokeWidth="1.35"
          className="text-ink"
        />
      </svg>

      {/* 5 Navigation Slots (Matches PAD_X = 20 / 480 = 4.1667% on each side) */}
      <div
        style={{ paddingInline: `${(PAD_X / W) * 100}%` }}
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
                  layoutId="top-dock-hover-aura"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="pointer-events-none absolute inset-x-1.5 inset-y-2 rounded-2xl bg-surface-secondary"
                  aria-hidden="true"
                />
              ) : null}

              {isActive ? (
                /* Active slot: crisp high-contrast label cleanly seated above the notch */
                <motion.span
                  key={`active-label-${item.href}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 -mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink"
                >
                  {item.label}
                </motion.span>
              ) : (
                /* Inactive slot: clear high-contrast icon + small label with spring hover */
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
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </motion.span>
                  <motion.span
                    animate={isHovered ? { y: -1 } : { y: 0 }}
                    transition={{ type: "spring", stiffness: 440, damping: 24 }}
                    className={cn(
                      "font-mono text-[10px] font-medium tracking-[0.04em] transition-colors",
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

      {/* Gliding Circular Active Orb Seated Inside the Moving Bottom Notch */}
      <motion.div
        style={{ left: orbLeftPercent }}
        className="pointer-events-none absolute -bottom-[17px] z-20 -translate-x-1/2"
      >
        <motion.div
          key={DOCK_ITEMS[activeIdx]?.href}
          initial={prefersReducedMotion ? false : { scale: 0.78, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="relative flex h-[40px] w-[40px] items-center justify-center rounded-full border border-ink bg-ink text-ink-inverse shadow-[0_8px_20px_rgba(0,0,0,0.28)]"
        >
          <span
            className="pointer-events-none absolute inset-[2px] rounded-full border border-ink-inverse/25"
            aria-hidden="true"
          />
          <ActiveIcon className="h-[18px] w-[18px]" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </nav>
  );
}
