import type { Metadata } from "next";
import { PageHeader } from "@/components/global/PageHeader";
import { JourneyTimelineView } from "@/components/journey/JourneyTimelineView";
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

      <section className="py-14 md:py-20">
        <div className="editorial-container">
          <JourneyTimelineView items={items} />
        </div>
      </section>
    </>
  );
}
