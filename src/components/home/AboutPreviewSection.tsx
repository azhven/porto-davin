"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Cpu,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { EditorialActionButton } from "@/components/global/EditorialActionButton";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { EducationItem, ProfileData } from "@/types/portfolio";

interface AboutPreviewSectionProps {
  index: string;
  profile: ProfileData;
  education: EducationItem[];
}

const FOCUS_TAGS = [
  "Artificial Intelligence",
  "Data Science",
  "IoT & Embedded Systems",
  "Software Engineering",
] as const;

export function AboutPreviewSection({
  index,
  profile,
  education,
}: AboutPreviewSectionProps) {
  const primaryEducation = education[0];

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Background"
            title="About"
            italicWord="Me"
            actionLabel="Full Profile"
            actionHref="/about"
          />

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Concise Highlighted Narrative */}
            <div className="min-w-0 lg:col-span-6">
              <h3 className="font-serif text-2xl font-semibold leading-[1.6] tracking-tight text-ink sm:text-4xl sm:leading-[1.45]">
                Building data-driven solutions across{" "}
                <span className="inline-block bg-ink px-2 py-0.5 leading-snug text-ink-inverse">
                  AI
                </span>
                ,{" "}
                <span className="inline-block bg-ink px-2 py-0.5 leading-snug text-ink-inverse">
                  Data Science
                </span>
                , and{" "}
                <span className="inline-block bg-ink px-2 py-0.5 leading-snug text-ink-inverse">
                  IoT
                </span>
                .
              </h3>

              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                {profile.bio}
              </p>

              <EditorialActionButton
                href="/about"
                variant="primary"
                className="mt-7"
                icon={
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                }
              >
                Explore Full Background
              </EditorialActionButton>
            </div>

            {/* Right: Bento Snapshot Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {/* Education Bento Card (full width) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 transition-colors hover:border-ink sm:col-span-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    <GraduationCap className="h-4 w-4 text-ink" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  {primaryEducation ? (
                    <span className="font-mono text-[11px] text-ink-muted">
                      {primaryEducation.period}
                    </span>
                  ) : null}
                </div>

                {primaryEducation ? (
                  <div className="mt-3">
                    <p className="font-serif text-xl font-semibold text-ink">
                      {primaryEducation.degree}
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {primaryEducation.institution}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-ink-secondary">
                    Informatics Undergraduate
                  </p>
                )}
              </motion.div>

              {/* Academic & Org Role Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 transition-colors hover:border-ink"
              >
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  <FlaskConical className="h-4 w-4 text-ink" aria-hidden="true" />
                  <span>Active Roles</span>
                </div>
                <p className="mt-3 text-sm font-medium text-ink">
                  Basic Systems Lab Assistant
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Research Staff at BEM FSM Diponegoro University
                </p>
              </motion.div>

              {/* Scholarship Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 transition-colors hover:border-ink"
              >
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  <Award className="h-4 w-4 text-ink" aria-hidden="true" />
                  <span>Scholarship</span>
                </div>
                <p className="mt-3 text-sm font-medium text-ink">
                  BSI Prestasi Unggulan
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Full merit awardee (2025–2028)
                </p>
              </motion.div>

              {/* Interactive Focus Tags */}
              <div className="rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 sm:col-span-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  <Cpu className="h-4 w-4 text-ink" aria-hidden="true" />
                  <span>Focus Areas</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FOCUS_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="cursor-default rounded-[var(--radius-control)] bg-surface-secondary/80 px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:bg-ink hover:text-ink-inverse"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
