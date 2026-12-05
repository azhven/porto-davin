import type { Metadata } from "next";
import { PageHeader } from "@/components/global/PageHeader";
import { ProjectsFilterGallery } from "@/components/projects/ProjectsFilterGallery";
import { getProjectsData } from "@/lib/data";
import { getSortedProjects } from "@/lib/project-utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected software engineering, web development, AI & machine learning, IoT, data, and academic projects.",
};

export default function ProjectsPage() {
  const { items } = getProjectsData();
  const ordered = getSortedProjects(items);

  return (
    <>
      <PageHeader
        eyebrow="Case Studies"
        title="Projects"
        italicWord="Archive"
        description="Engineering builds, academic projects, and technical experiments—documented from problem framing to outcomes."
        meta={`${ordered.length} ${ordered.length === 1 ? "Project" : "Projects"}`}
      />

      <ProjectsFilterGallery projects={ordered} />
    </>
  );
}
