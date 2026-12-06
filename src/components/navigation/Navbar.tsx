"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, FileText, Menu, X } from "lucide-react";
import { DepLogo } from "@/components/global/DepLogo";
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
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Desktop smart navbar: visible at top, hides on scroll down, reappears on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY < 48) {
        setNavVisible(true);
      } else if (currentY - lastScrollY.current > 8) {
        setNavVisible(false);
      } else if (lastScrollY.current - currentY > 6) {
        setNavVisible(true);
      }
      lastScrollY.current = currentY;
    };

    handleScroll();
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
      {/* Persistent top-edge reading progress hairline (remains visible even when Navbar hides) */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-ink"
        aria-hidden="true"
      />

      <motion.header
        initial={false}
        animate={{ y: navVisible || mobileOpen ? 0 : "-120%" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3.5 z-50 px-3 sm:px-6 lg:px-8"
      >
        <div
          className={cn(
            "pointer-events-auto relative mx-auto flex h-14 items-center justify-between gap-4 overflow-hidden rounded-2xl border backdrop-blur-md transition-[max-width,background-color,box-shadow,border-color] duration-300 ease-out sm:px-5 px-4",
            scrolled
              ? "max-w-5xl border-border-strong bg-surface/90 shadow-lg"
              : "max-w-[1360px] border-border-strong/70 bg-surface/80 shadow-sm",
          )}
        >
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 focus-visible:outline-offset-4"
            aria-label={`${nickname} — Home`}
          >
            <motion.span
              whileHover={{ rotate: -6, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex"
            >
              <DepLogo className="h-6 w-6 text-ink" />
            </motion.span>
            <span className="font-serif text-lg font-bold tracking-tight text-ink transition-opacity group-hover:opacity-75">
              {wordmark}
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted sm:inline-flex">
              <span>/ {nickname}</span>
              <span
                className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ink"
                aria-hidden="true"
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-6 lg:flex"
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
                    "relative py-2 text-sm transition-colors",
                    active
                      ? "font-semibold text-ink"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <motion.span
                    className="relative z-10 inline-block"
                    animate={{ y: hovered && !active ? -1 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {item.label}
                  </motion.span>

                  {/* Soft hover underline for inactive items */}
                  {hovered && !active ? (
                    <motion.span
                      layoutId="navbar-hover-line"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 36,
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[1.5px] bg-border-strong"
                      aria-hidden="true"
                    />
                  ) : null}

                  {/* Active sliding editorial underline */}
                  {active ? (
                    <motion.span
                      layoutId="navbar-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] bg-ink"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Controls */}
          <div className="hidden items-center gap-2 lg:flex">
            <div className="inline-flex h-9 items-center overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated">
              <a
                href={cvPath}
                target="_blank"
                rel="noopener noreferrer"
                title="Preview CV in new tab"
                className="inline-flex h-full items-center gap-1.5 px-3 text-xs font-medium text-ink transition-colors hover:bg-surface-secondary"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV</span>
              </a>
              <a
                href={cvPath}
                download="Davin-CV.pdf"
                aria-label="Download CV PDF"
                title="Download CV PDF"
                className="group inline-flex h-full items-center border-l border-border-subtle px-2.5 text-ink-secondary transition-colors hover:bg-ink hover:text-ink-inverse"
              >
                <Download
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ink-inverse"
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
                className="flex items-center gap-2.5 font-serif text-2xl font-bold tracking-tight text-ink"
              >
                <DepLogo className="h-6 w-6 text-ink" />
                <span>
                  {wordmark} <span className="font-normal text-ink-muted">/ {nickname}</span>
                </span>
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
                          "group flex items-baseline gap-4 py-1 font-serif text-5xl font-semibold tracking-tight transition-colors sm:text-6xl",
                          active
                            ? "text-ink"
                            : "text-ink-muted hover:text-ink",
                        )}
                      >
                        <span className="font-mono text-xs tracking-widest text-ink-muted">
                          0{idx + 1}
                        </span>
                        <span
                          className={cn(
                            active && "bg-ink px-3 py-0.5 text-ink-inverse",
                          )}
                        >
                          {item.label}
                        </span>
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
