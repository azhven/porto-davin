import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SkillsShowcase } from "@/components/global/SkillsShowcase";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  index: string;
  categories: SkillCategory[];
}

export function SkillsSection({ index, categories }: SkillsSectionProps) {
  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Tools & Stack"
            title="Skills &"
            italicWord="Technologies"
            actionLabel="Details in About"
            actionHref="/about#skills"
          />

          <SkillsShowcase
            categories={categories}
            layoutIdPrefix="home-skills"
            showDescriptions={false}
            showMarquee
          />
        </EditorialReveal>
      </div>
    </section>
  );
}
