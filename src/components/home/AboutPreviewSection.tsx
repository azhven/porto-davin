import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { EducationItem, ProfileData } from "@/types/portfolio";

interface AboutPreviewSectionProps {
  index: string;
  profile: ProfileData;
  education: EducationItem[];
}

export function AboutPreviewSection({
  index,
  profile,
  education,
}: AboutPreviewSectionProps) {
  const primaryEducation = education[0];

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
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

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-serif text-3xl leading-snug text-ink sm:text-4xl">
                Informatics student focused on AI, Data Science, and IoT —
                learning through building, research, and campus organizations.
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                {profile.bio}
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-secondary"
              >
                <span>Read Academic & Personal Narrative</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-6 border-t border-border-subtle pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Education Focus
                </p>
                {primaryEducation ? (
                  <div className="mt-2">
                    <p className="text-base font-medium text-ink">
                      {primaryEducation.degree} — {primaryEducation.fieldOfStudy}
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {primaryEducation.institution} · {primaryEducation.period}
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-ink-secondary">
                    Informatics undergraduate path — institution details to be
                    added during Content Integration.
                  </p>
                )}
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Technology Interests
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Software Engineering, Modern Web Architecture, AI & Machine
                  Learning, Data Systems, and Embedded / IoT Exploration.
                </p>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
