import Link from "next/link";
import { BookOpen, Cpu, GraduationCap, Trophy } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { JourneyItem, JourneyItemType } from "@/types/portfolio";

interface LearningJourneySectionProps {
  index: string;
  items: JourneyItem[];
  maxItems?: number;
}

function MilestoneIcon({
  type,
  className,
}: {
  type: JourneyItemType;
  className?: string;
}) {
  switch (type) {
    case "Academic Milestone":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "Competition":
      return <Trophy className={className} aria-hidden="true" />;
    case "Exploration":
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}

export function LearningJourneySection({
  index,
  items,
  maxItems = 4,
}: LearningJourneySectionProps) {
  // Show the 4 most recent milestones in horizontal progression (left -> right)
  const milestones = items.slice(-maxItems);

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
            <div className="relative">
              {/* Connecting Horizontal Timeline Rail on Desktop */}
              <div
                className="pointer-events-none absolute left-3 right-3 top-3.5 hidden h-px bg-border-strong lg:block"
                aria-hidden="true"
              />

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {milestones.map((item) => (
                  <Link
                    key={item.id}
                    href="/journey"
                    className="group relative flex min-w-0 flex-col focus-visible:outline-offset-4"
                  >
                    {/* Top Row: Category Symbol Node on the Horizontal Rail + Date */}
                    <div className="relative z-10 flex items-center gap-3">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border border-ink bg-surface text-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-ink-inverse"
                        aria-hidden="true"
                      >
                        <MilestoneIcon
                          type={item.type}
                          className="h-3.5 w-3.5"
                        />
                      </span>
                      <span className="bg-surface pr-2 font-mono text-xs font-medium text-ink-muted transition-colors group-hover:text-ink">
                        {item.date}
                      </span>
                    </div>

                    {/* Concise Milestone Card Content */}
                    <div className="mt-4 flex min-w-0 flex-1 flex-col justify-between rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-5 transition-colors duration-200 group-hover:border-ink">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {item.type}
                        </p>
                        <h3 className="mt-2 line-clamp-2 font-serif text-lg font-semibold leading-[1.35] text-ink">
                          {item.title}
                        </h3>
                      </div>

                      {item.organization ? (
                        <p className="mt-4 truncate border-t border-border-subtle pt-3 font-mono text-[11px] text-ink-secondary">
                          {item.organization}
                        </p>
                      ) : (
                        <p className="mt-4 truncate border-t border-border-subtle pt-3 font-mono text-[11px] text-ink-secondary">
                          Independent Exploration
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
