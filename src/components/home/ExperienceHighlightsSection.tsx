import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceHighlightsSectionProps {
  index: string;
  items: ExperienceItem[];
  maxItems?: number;
}

export function ExperienceHighlightsSection({
  index,
  items,
  maxItems = 3,
}: ExperienceHighlightsSectionProps) {
  const highlights = (
    items.some((item) => item.featured)
      ? items.filter((item) => item.featured)
      : items
  ).slice(0, maxItems);

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Roles & Activities"
            title="Experience"
            italicWord="Highlights"
            actionLabel="Full Timeline"
            actionHref="/about#experience"
          />

          {highlights.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Experience"
              title="Organizations, committees, and academic roles."
              description="Roles across organizations, committees, practicums, and training will be listed here."
              actionLabel="View Experience"
              actionHref="/about#experience"
            />
          ) : (
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {highlights.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-4 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <div className="font-mono text-xs text-ink-muted md:col-span-3">
                    <p>{item.period}</p>
                    <p className="mt-1 uppercase tracking-wider">
                      {item.category}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-serif text-2xl text-ink">
                      {item.role}
                      <span className="ml-2 text-ink-secondary">
                        — {item.organization}
                      </span>
                    </h3>
                    {item.highlights[0] ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.highlights[0]}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
