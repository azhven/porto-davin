"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { EditorialActionButton } from "@/components/global/EditorialActionButton";
import { InteractiveHeroPortrait } from "@/components/home/InteractiveHeroPortrait";
import type { ProfileData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="editorial-grid-bg overflow-x-clip py-5 sm:py-16 md:py-24 lg:py-28">
      <div className="editorial-container grid items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
        >
          <h1 className="font-serif text-5xl font-bold leading-[0.94] tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-[7rem]">
            {profile.nickname}
            <span className="ml-3 align-baseline font-mono text-sm uppercase tracking-[0.25em] text-ink-muted">
              [{profile.wordmark}]
            </span>
          </h1>

          <p className="mt-3 font-mono text-xs tracking-[0.06em] text-ink-secondary sm:mt-4 sm:text-sm">
            {profile.positioning}
          </p>

          <p className="mt-4 max-w-2xl font-serif text-xl font-medium leading-snug text-ink-secondary sm:mt-6 sm:text-3xl">
            “{profile.tagline}”
          </p>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:mt-5 sm:text-base">
            {profile.bio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
            <EditorialActionButton
              href="/projects"
              variant="primary"
              className="px-6"
              icon={
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              }
            >
              Explore Projects
            </EditorialActionButton>

            <EditorialActionButton
              href={profile.cvPath}
              download="Davin-CV.pdf"
              variant="secondary"
              icon={
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              }
            >
              Download CV
            </EditorialActionButton>

            <EditorialActionButton
              href={profile.cvPath}
              external
              variant="ghost"
              icon={
                <ExternalLink
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              }
            >
              Preview CV
            </EditorialActionButton>
          </div>
        </motion.div>

        {/* Interactive Orbital Portrait Stage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full lg:col-span-5"
        >
          <InteractiveHeroPortrait
            src={profile.profileImage}
            name={profile.fullName.trim() || profile.nickname}
            wordmark={profile.wordmark}
          />
        </motion.div>
      </div>
    </section>
  );
}
