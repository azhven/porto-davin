import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getSortedProjects } from "@/lib/project-utils";
import type { ProjectItem } from "@/types/portfolio";

interface FeaturedProjectsSectionProps {
  index: string;
  projects: ProjectItem[];
  maxItems?: number;
}

export function FeaturedProjectsSection({
  index,
  projects,
  maxItems = 3,
}: FeaturedProjectsSectionProps) {
  const ordered = getSortedProjects(projects);
  const featuredList = ordered.filter((p) => p.featured);
  const selected = (featuredList.length > 0 ? featuredList : ordered).slice(
    0,
    maxItems,
  );

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Projects"
            title="Featured"
            italicWord="Projects"
            actionLabel="All Projects"
            actionHref="/projects"
          />

          {selected.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Projects"
              title="Projects coming soon."
              description="Case studies and engineering builds will appear here as they are documented."
              actionLabel="Browse Projects"
              actionHref="/projects"
            />
          ) : (
            <div className="space-y-6">
              <ProjectCard project={selected[0]} index={0} variant="featured" />

              {selected.length > 1 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {selected.slice(1).map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx + 1}
                      variant="grid"
                    />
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
