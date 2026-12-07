"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { DepLogo } from "@/components/global/DepLogo";
import { ThemeToggle } from "@/components/global/ThemeToggle";
import { TopNotchedDock } from "@/components/navigation/TopNotchedDock";

interface NavbarProps {
  wordmark: string;
  nickname: string;
  cvPath: string;
}

export function Navbar({ wordmark, nickname, cvPath }: NavbarProps) {
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Smart top header: stays visible near top, hides cleanly on scroll down, reappears on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY < 64) {
        setNavVisible(true);
      } else if (currentY - lastScrollY.current > 10) {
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

  return (
    <>
      {/* Persistent top-edge reading progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-ink"
        aria-hidden="true"
      />

      {/* Top Header: Single clean row on Mobile (DEP + CV/Theme) & 3-part row on Desktop */}
      <motion.header
        initial={false}
        animate={{ y: navVisible ? 0 : "-220%", opacity: navVisible ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          {/* Left Wing: Brand Wordmark Pill */}
          <div className="pointer-events-auto lg:justify-self-start">
            <Link
              href="/"
              className="group inline-flex h-11 items-center gap-2 rounded-2xl border border-border-strong/75 bg-surface/85 px-3.5 shadow-sm backdrop-blur-md transition-colors hover:border-ink focus-visible:outline-offset-4 lg:h-12 lg:gap-2.5 lg:px-4"
              aria-label={`${nickname} — Home`}
            >
              <motion.span
                whileHover={{ rotate: -8, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex"
              >
                <DepLogo className="h-5 w-5 text-ink sm:h-6 sm:w-6" />
              </motion.span>
              <span className="font-serif text-base font-bold tracking-tight text-ink transition-opacity group-hover:opacity-75 sm:text-lg">
                {wordmark}
              </span>
            </Link>
          </div>

          {/* Center Gliding-Notch Dock on Desktop ONLY */}
          <div className="pointer-events-auto hidden justify-center lg:flex lg:w-[480px]">
            <TopNotchedDock notchEdge="bottom" />
          </div>

          {/* Right Wing: CV & Theme Toggle Pill */}
          <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-border-strong/75 bg-surface/85 p-1 shadow-sm backdrop-blur-md lg:justify-self-end lg:p-1.5">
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
        </div>
      </motion.header>

      {/* Mobile / Tablet Bottom Gliding-Notch Dock (Ergonomic thumb reach, top-facing concave notch) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="pointer-events-auto w-full max-w-[420px]">
          <TopNotchedDock notchEdge="top" />
        </div>
      </div>
    </>
  );
}
