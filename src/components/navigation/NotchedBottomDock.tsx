"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, FolderKanban, Home, Mail, User } from "lucide-react";
import { cn } from "@/lib/cn";

const LEFT_ITEMS = [
  { label: "About", href: "/about", icon: User },
  { label: "Projects", href: "/projects", icon: FolderKanban },
] as const;

const RIGHT_ITEMS = [
  { label: "Journey", href: "/journey", icon: Compass },
  { label: "Contact", href: "/contact", icon: Mail },
] as const;

// Exact pill-with-concave-center-notch path in 420x68 coordinates
const DOCK_STROKE_PATH =
  "M 34 0.75 L 152 0.75 C 172 0.75, 174 40, 210 40 C 246 40, 248 0.75, 268 0.75 L 386 0.75 A 33.25 33.25 0 0 1 386 67.25 L 34 67.25 A 33.25 33.25 0 0 1 34 0.75 Z";

// Normalized 0..1 objectBoundingBox equivalent for CSS clip-path
const DOCK_CLIP_PATH =
  "M 0.081 0 L 0.3619 0 C 0.4095 0, 0.4143 0.5882, 0.5 0.5882 C 0.5857 0.5882, 0.5905 0, 0.6381 0 L 0.919 0 C 0.9637 0, 1 0.2239, 1 0.5 C 1 0.7761, 0.9637 1, 0.919 1 L 0.081 1 C 0.0363 1, 0 0.7761, 0 0.5 C 0 0.2239, 0.0363 0, 0.081 0 Z";

export function NotchedBottomDock() {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isHomeActive = isRouteActive("/");

  return (
    <nav
      aria-label="Primary bottom dock navigation"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-3 sm:bottom-5"
    >
      {/* Hidden SVG clip-path definition */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="notched-dock-clip" clipPathUnits="objectBoundingBox">
            <path d={DOCK_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="pointer-events-auto relative h-[68px] w-full max-w-[420px] select-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.22)]">
        {/* Clipped Smoked Monochrome Frosted Glass Surface */}
        <div
          style={{ clipPath: "url(#notched-dock-clip)" }}
          className="absolute inset-0 bg-surface/80 backdrop-blur-xl dark:bg-[#141414]/82"
        >
          {/* Subtle Top Specular Glass Sheen */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/[0.03] via-transparent to-black/[0.06] dark:from-white/[0.11] dark:via-white/[0.02] dark:to-black/[0.25]"
            aria-hidden="true"
          />
        </div>

        {/* Crisp Luminous Specular Rim along the Curved Notch Silhouette */}
        <svg
          viewBox="0 0 420 68"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="dock-specular-rim"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="currentColor"
                stopOpacity="0.42"
              />
              <stop
                offset="55%"
                stopColor="currentColor"
                stopOpacity="0.18"
              />
              <stop
                offset="100%"
                stopColor="currentColor"
                stopOpacity="0.28"
              />
            </linearGradient>
          </defs>
          <path
            d={DOCK_STROKE_PATH}
            fill="none"
            stroke="url(#dock-specular-rim)"
            strokeWidth="1.25"
            className="text-ink"
          />
        </svg>

        {/* Elevated Center Circular Home Orb Seated in the Concave Notch */}
        <div className="absolute -top-[22px] left-1/2 z-20 -translate-x-1/2">
          <Link
            href="/"
            aria-label="Home"
            aria-current={isHomeActive ? "page" : undefined}
            className="group relative flex flex-col items-center focus-visible:outline-none"
          >
            <motion.span
              whileHover={{ scale: 1.07, y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={cn(
                "relative flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-200",
                isHomeActive
                  ? "border-ink bg-ink text-ink-inverse shadow-[0_8px_22px_rgba(0,0,0,0.3)]"
                  : "border-border-strong bg-surface-elevated/95 text-ink shadow-[0_8px_20px_rgba(0,0,0,0.16)] group-hover:border-ink group-hover:bg-ink group-hover:text-ink-inverse",
              )}
            >
              {/* Subtle inner highlight ring */}
              <span
                className={cn(
                  "pointer-events-none absolute inset-[2px] rounded-full border",
                  isHomeActive
                    ? "border-ink-inverse/20"
                    : "border-ink/10 group-hover:border-ink-inverse/20",
                )}
                aria-hidden="true"
              />
              <Home className="h-5 w-5" aria-hidden="true" />
            </motion.span>
          </Link>
        </div>

        {/* Center "Home" micro-label + subtle pill bar below the notch */}
        <div className="pointer-events-none absolute bottom-[6px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1">
          <span
            className={cn(
              "font-mono text-[9px] font-medium uppercase tracking-[0.14em] transition-colors",
              isHomeActive ? "text-ink" : "text-ink-muted",
            )}
          >
            Home
          </span>
          <span
            className="h-[2.5px] w-10 rounded-full bg-ink/25"
            aria-hidden="true"
          />
        </div>

        {/* Symmetrical 2-Left / 2-Right Navigation Items */}
        <div className="relative z-10 grid h-full grid-cols-5 items-center px-3 sm:px-4">
          {LEFT_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex flex-col items-center justify-center gap-1 py-1.5 transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <span className="relative inline-flex">
                  <Icon
                    className={cn(
                      "h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5",
                      active && "scale-105",
                    )}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.04em]",
                    active ? "font-semibold text-ink" : "font-medium",
                  )}
                >
                  {item.label}
                </span>
                {active ? (
                  <motion.span
                    layoutId="notched-dock-dot"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute bottom-1 h-1 w-1 rounded-full bg-ink"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}

          {/* Empty Center Spacer Reserved for the Concave Notch */}
          <div aria-hidden="true" />

          {RIGHT_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex flex-col items-center justify-center gap-1 py-1.5 transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <span className="relative inline-flex">
                  <Icon
                    className={cn(
                      "h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5",
                      active && "scale-105",
                    )}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.04em]",
                    active ? "font-semibold text-ink" : "font-medium",
                  )}
                >
                  {item.label}
                </span>
                {active ? (
                  <motion.span
                    layoutId="notched-dock-dot"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute bottom-1 h-1 w-1 rounded-full bg-ink"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
