import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { JourneyItem } from "@/types/portfolio";

interface LearningJourneySectionProps {
  index: string;
  items: JourneyItem[];
  maxItems?: number;
}

export function LearningJourneySection({
  index,
  items,
  maxItems = 4,
}: LearningJourneySectionProps) {
  const milestones = items.slice(0, maxItems);

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Timeline"
            title="Learning"
            italicWord="Journey"
            actionLabel="Explore Journey"
            actionHref="/journey"
          />

          {milestones.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Journey"
              title="Milestones coming soon."
              description="Courses, competitions, and training milestones will be added here."
              actionLabel="Open Journey Page"
              actionHref="/journey"
            />
          ) : (
            <div className="relative space-y-6 border-l border-border-strong pl-6 md:pl-8">
              {milestones.map((item) => (
                <article key={item.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-2 h-2.5 w-2.5 border border-ink bg-surface md:-left-[37px]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                    <span>{item.date}</span>
                    <span>·</span>
                    <span className="uppercase tracking-wider">{item.type}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
