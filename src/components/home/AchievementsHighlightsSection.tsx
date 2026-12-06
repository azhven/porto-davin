import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { AchievementItem, CertificationItem } from "@/types/portfolio";

interface AchievementsHighlightsSectionProps {
  index: string;
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  maxItems?: number;
}

export function AchievementsHighlightsSection({
  index,
  achievements,
  certifications,
  maxItems = 3,
}: AchievementsHighlightsSectionProps) {
  const combined = [
    ...achievements.map((item) => ({
      id: item.id,
      title: item.title,
      issuer: item.organizer,
      year: item.year,
      kind: "Achievement",
      featured: item.featured ?? false,
    })),
    ...certifications.map((item) => ({
      id: item.id,
      title: item.title,
      issuer: item.institution,
      year: item.year,
      kind: "Certification",
      featured: item.featured ?? false,
    })),
  ];

  const highlights = (
    combined.some((item) => item.featured)
      ? combined.filter((item) => item.featured)
      : combined
  ).slice(0, maxItems);

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Awards & Certificates"
            title="Achievements &"
            italicWord="Certifications"
            actionLabel="View All in About"
            actionHref="/about#achievements"
          />

          {highlights.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Credentials"
              title="Awards and certifications."
              description="Competition results and completed certifications will be listed here."
              actionLabel="View in About"
              actionHref="/about#achievements"
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      <span>{item.kind}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-[1.35] text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-ink-secondary">{item.issuer}</p>
                </article>
              ))}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
