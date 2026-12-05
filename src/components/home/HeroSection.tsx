"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { PortraitPlaceholder } from "@/components/global/PortraitPlaceholder";
import type { ProfileData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="editorial-grid-bg border-b border-border-subtle py-16 md:py-24 lg:py-28">
      <div className="editorial-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {profile.positioning}
          </p>

          <h1 className="mt-5 font-serif text-6xl leading-[0.94] tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-[7rem]">
            {profile.nickname}
            <span className="ml-3 align-baseline font-mono text-sm uppercase tracking-[0.25em] text-ink-muted">
              [{profile.wordmark}]
            </span>
          </h1>

          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-ink-secondary sm:text-3xl">
            “{profile.tagline}”
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-6 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={profile.cvPath}
              download="Davin-CV.pdf"
              className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-border-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-secondary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-[var(--radius-control)] border border-border-subtle px-4 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
            >
              <span>Preview CV</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <PortraitPlaceholder
            src={profile.profileImage}
            name={profile.fullName.trim() || profile.nickname}
            wordmark={profile.wordmark}
          />
        </motion.div>
      </div>
    </section>
  );
}
