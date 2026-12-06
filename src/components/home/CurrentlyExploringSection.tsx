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
                    className="rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-6 md:p-8"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      <span>
                        {topic.isPrimary ? "Primary Focus" : "Active Topic"}
                      </span>
                      <span className="text-ink-secondary">
                        ● {topic.status}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-[1.35] text-ink sm:text-3xl">
                      {topic.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {topic.description}
                    </p>
                  </article>
                ))}
              </div>

              {data.additionalTags.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border-subtle pt-5">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Also exploring:
                  </span>
                  {data.additionalTags.map((tag, idx) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-3 font-mono text-xs text-ink-secondary"
                    >
                      {idx > 0 ? (
                        <span className="text-border-strong" aria-hidden="true">
                          /
                        </span>
                      ) : null}
                      <span>{tag}</span>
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
