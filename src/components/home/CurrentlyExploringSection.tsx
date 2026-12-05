import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { CurrentlyExploringData } from "@/types/portfolio";

interface CurrentlyExploringSectionProps {
  index: string;
  data: CurrentlyExploringData;
  maxItems?: number;
}

export function CurrentlyExploringSection({
  index,
  data,
  maxItems = 2,
}: CurrentlyExploringSectionProps) {
  const topics = data.topics.slice(0, maxItems);

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Focus Areas"
            title="Currently"
            italicWord="Exploring"
          />

          {topics.length === 0 && data.additionalTags.length === 0 ? (
            <EditorialEmptyState
              eyebrow="In Progress"
              title="Topics and experiments in progress."
              description="Subjects, research topics, and tools currently being studied will be listed here."
            />
          ) : (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {topics.map((topic) => (
                  <article
                    key={topic.id}
                    className="border border-border-subtle bg-surface-elevated p-6 md:p-8"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      <span>
                        {topic.isPrimary ? "Primary Focus" : "Active Topic"}
                      </span>
                      <span className="border border-border-subtle px-2 py-0.5 text-ink-secondary">
                        {topic.status}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-ink">
                      {topic.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {topic.description}
                    </p>
                  </article>
                ))}
              </div>

              {data.additionalTags.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="mr-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Also exploring:
                  </span>
                  {data.additionalTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-border-subtle px-3 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
