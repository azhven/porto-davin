"use client";

import { motion } from "framer-motion";
import { Check, Layers, Palette, Type, FolderTree } from "lucide-react";
import { ThemeToggle } from "@/components/global/ThemeToggle";
import type { HomeSectionConfig, ProfileData } from "@/types/portfolio";

interface FoundationShowcaseProps {
  profile: ProfileData;
  homeSections: HomeSectionConfig[];
  skillCategoriesCount: number;
  dataFilesCount: number;
}

const MONOCHROME_SWATCHES = [
  { name: "Surface Primary", token: "--surface-primary", usage: "Page canvas" },
  { name: "Surface Secondary", token: "--surface-secondary", usage: "Subtle containers" },
  { name: "Surface Elevated", token: "--surface-elevated", usage: "Interactive panels" },
  { name: "Ink Primary", token: "--ink-primary", usage: "Headings & body copy" },
  { name: "Ink Secondary", token: "--ink-secondary", usage: "Supporting prose" },
  { name: "Ink Muted", token: "--ink-muted", usage: "Metadata & labels" },
  { name: "Border Subtle", token: "--border-subtle", usage: "Thin editorial dividers" },
  { name: "Border Strong", token: "--border-strong", usage: "Active control borders" },
] as const;

export function FoundationShowcase({
  profile,
  homeSections,
  skillCategoriesCount,
  dataFilesCount,
}: FoundationShowcaseProps) {
  return (
    <div className="min-h-screen editorial-grid-bg">
      {/* Top Foundation Bar */}
      <header className="border-b border-border-subtle bg-surface/90 backdrop-blur-sm">
        <div className="editorial-container flex h-[var(--nav-height)] items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl tracking-tight text-ink">
              {profile.wordmark}
            </span>
            <span className="h-4 w-px bg-border-strong" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Phase 1 — Foundation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-ink-muted sm:inline">
              Monochrome System
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="editorial-container py-16 md:py-24">
        {/* Identity & Editorial Direction */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 pb-16 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {profile.positioning}
            </p>
            <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-7xl md:text-8xl">
              {profile.nickname}
              <span className="ml-3 text-ink-muted italic font-normal text-3xl sm:text-5xl">
                / {profile.wordmark}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-ink-secondary sm:text-3xl">
              “{profile.tagline}”
            </p>
          </div>

          <div className="border-l border-border-subtle pl-5 md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Active Build Gate
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Foundation architecture, Next.js App Router, TypeScript strict schema,
              monochrome tokens, typography, and initial JSON data layer are ready
              for localhost verification.
            </p>
          </div>
        </motion.section>

        <div className="editorial-divider" />

        {/* Typography Specimen */}
        <section className="py-14">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Typography System</span>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="border border-border-subtle bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Instrument Serif — Editorial Display
              </p>
              <p className="mt-4 font-serif text-4xl leading-tight text-ink">
                Curiosity drives technical craft.
              </p>
              <p className="mt-2 font-serif text-2xl italic text-ink-secondary">
                Italic editorial emphasis
              </p>
            </div>

            <div className="border border-border-subtle bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Geist Sans — Body & UI
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink">
                {profile.bio}
              </p>
              <p className="mt-3 text-sm text-ink-muted">
                Clean, legible interface copy for navigation, descriptions, and documentation.
              </p>
            </div>

            <div className="border border-border-subtle bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Geist Mono — Technical Metadata
              </p>
              <p className="mt-4 font-mono text-sm leading-relaxed text-ink">
                NEXT.JS 16 · TYPESCRIPT · TAILWIND V4
              </p>
              <p className="mt-3 font-mono text-xs text-ink-muted">
                Used for terminal commands, dates, categories, and system labels.
              </p>
            </div>
          </div>
        </section>

        <div className="editorial-divider" />

        {/* Monochrome Design Tokens */}
        <section className="py-14">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Monochrome Design Tokens</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MONOCHROME_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="flex items-center gap-4 border border-border-subtle bg-surface p-4"
              >
                <div
                  className="h-10 w-10 shrink-0 border border-border-strong"
                  style={{ backgroundColor: `var(${swatch.token})` }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {swatch.name}
                  </p>
                  <p className="truncate font-mono text-[11px] text-ink-muted">
                    {swatch.token}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="editorial-divider" />

        {/* Architecture & Data Layer Summary */}
        <section className="grid gap-10 py-14 md:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
              <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Architecture & Data Layer</span>
            </div>

            <div className="space-y-3 border border-border-subtle bg-surface p-6">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-sm">
                <span className="text-ink-secondary">Structured JSON Data Files</span>
                <span className="font-mono text-ink">{dataFilesCount} files</span>
              </div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-sm">
                <span className="text-ink-secondary">Skill Categories Schema</span>
                <span className="font-mono text-ink">{skillCategoriesCount} groups</span>
              </div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-sm">
                <span className="text-ink-secondary">Markdown Case Study Folders</span>
                <span className="font-mono text-ink">projects / experience</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-secondary">Fictional Portfolio Content</span>
                <span className="font-mono text-ink">0 (strictly policy-clean)</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Configured Home Section Order (home-config.json)</span>
            </div>

            <div className="border border-border-subtle bg-surface p-6">
              <ol className="grid gap-2 sm:grid-cols-2">
                {homeSections.map((section) => (
                  <li
                    key={section.id}
                    className="flex items-center gap-2.5 text-sm text-ink-secondary"
                  >
                    <span className="font-mono text-xs text-ink-muted">
                      {String(section.order).padStart(2, "0")}
                    </span>
                    <Check className="h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                    <span className="truncate">{section.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
