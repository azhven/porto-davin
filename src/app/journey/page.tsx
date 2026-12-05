import type { Metadata } from "next";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { PageHeader } from "@/components/global/PageHeader";
import { getJourneyData } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Learning journey, technical milestones, courses, competitions, training, and continuous academic growth.",
};

export default function JourneyPage() {
  const { items } = getJourneyData();

  return (
    <>
      <PageHeader
        eyebrow="Timeline"
        title="Learning"
        italicWord="Journey"
        description="Courses, training, competitions, and academic milestones along the way."
        meta={`${items.length} ${items.length === 1 ? "Milestone" : "Milestones"}`}
      />

      <section className="py-16 md:py-24">
        <div className="editorial-container">
          {items.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Timeline"
              title="Milestones coming soon."
              description="Courses, certifications, bootcamps, competitions, and academic milestones will be added here."
              actionLabel="View About & Education"
              actionHref="/about"
            />
          ) : (
            <div className="relative space-y-10 border-l border-border-strong pl-6 md:pl-10">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="relative border border-border-subtle bg-surface p-6 md:p-8"
                >
                  <span
                    className="absolute -left-[31px] top-8 h-3 w-3 border border-ink bg-surface md:-left-[47px]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                    <div className="flex items-center gap-3">
                      <span>{item.date}</span>
                      <span>·</span>
                      <span className="uppercase tracking-wider">
                        {item.type}
                      </span>
                    </div>
                    {item.organization ? <span>{item.organization}</span> : null}
                  </div>

                  <h2 className="mt-3 font-serif text-3xl text-ink">
                    {item.title}
                  </h2>

                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>

                  {item.takeaways && item.takeaways.length > 0 ? (
                    <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
                      {item.takeaways.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}

                  {item.tags && item.tags.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
