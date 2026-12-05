import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Web Development",
  "AI & Machine Learning",
  "IoT & Embedded Systems",
  "Data & Database",
  "Academic Projects",
];

export function slugifyProjectTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getSortedProjects(projects: ProjectItem[]): ProjectItem[] {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getProjectBySlug(
  projects: ProjectItem[],
  slug: string,
): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  projects: ProjectItem[],
  slug: string,
): { previous: ProjectItem | null; next: ProjectItem | null } {
  const ordered = getSortedProjects(projects);
  const index = ordered.findIndex((item) => item.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}
