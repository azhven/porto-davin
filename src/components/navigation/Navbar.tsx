"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/global/ThemeToggle";
import { cn } from "@/lib/cn";

interface NavbarProps {
  wordmark: string;
  nickname: string;
  cvPath: string;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar({ wordmark, nickname, cvPath }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  // Desktop smart navbar: visible at top, hides on scroll down, reappears on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 48) {
        setNavVisible(true);
      } else if (currentY - lastScrollY.current > 8) {
        setNavVisible(false);
      } else if (lastScrollY.current - currentY > 6) {
        setNavVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile overlay on Escape key and lock scroll while open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: navVisible || mobileOpen ? 0 : "-100%" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-surface/90 backdrop-blur-md"
      >
        <div className="editorial-container flex h-[var(--nav-height)] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-baseline gap-2.5 focus-visible:outline-offset-4"
            aria-label={`${nickname} — Home`}
          >
            <span className="font-serif text-2xl tracking-tight text-ink transition-opacity group-hover:opacity-75">
              {wordmark}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted sm:inline">
              / {nickname}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              const hovered = hoveredHref === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onBlur={() => setHoveredHref(null)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 text-sm transition-colors",
                    active
                      ? "font-medium text-ink"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  {/* Sliding subtle architectural hover block */}
                  {hovered ? (
                    <motion.span
                      layoutId="navbar-hover-frame"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 36,
                      }}
                      className="absolute inset-0 rounded-[var(--radius-control)] border border-border-subtle bg-surface-secondary/75"
                      aria-hidden="true"
                    />
                  ) : null}

                  <motion.span
                    className="relative z-10 inline-block"
                    animate={{ y: hovered && !active ? -0.5 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {item.label}
                  </motion.span>

                  {/* Sliding architectural underline */}
                  {active ? (
                    <motion.span
                      layoutId="navbar-active-rule"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-[1.5px] bg-ink"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <div className="inline-flex h-9 items-center overflow-hidden rounded-[var(--radius-control)] border border-border-subtle">
              <a
                href={cvPath}
                target="_blank"
                rel="noopener noreferrer"
                title="Preview CV in new tab"
                className="inline-flex h-full items-center gap-1.5 px-3 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-surface-secondary"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV</span>
              </a>
              <a
                href={cvPath}
                download="Davin-CV.pdf"
                aria-label="Download CV PDF"
                title="Download CV PDF"
                className="inline-flex h-full items-center border-l border-border-subtle px-2.5 text-ink-secondary transition-colors hover:bg-surface-secondary hover:text-ink"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <ThemeToggle />
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-border-subtle bg-surface-elevated text-ink transition-colors hover:border-border-strong"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Tablet / Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-surface p-6 sm:p-10 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl tracking-tight text-ink"
              >
                {wordmark} <span className="text-ink-muted">/ {nickname}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-ink transition-colors hover:bg-surface-secondary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto py-8">
              <ul className="space-y-3 sm:space-y-4">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + idx * 0.04,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-baseline gap-4 py-1 font-serif text-5xl tracking-tight transition-colors sm:text-6xl",
                          active
                            ? "italic text-ink"
                            : "text-ink-muted hover:text-ink",
                        )}
                      >
                        <span className="font-mono text-xs tracking-widest text-ink-muted">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
              <div className="flex items-center gap-2">
                <a
                  href={cvPath}
                  download="Davin-CV.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href={cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-subtle px-3 py-2 font-mono text-xs uppercase tracking-wider text-ink-secondary"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview</span>
                </a>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                {nickname} Portfolio
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
