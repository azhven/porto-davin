import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseStudyToc } from "@/components/projects/CaseStudyToc";
import { ProjectGalleryLightbox } from "@/components/projects/ProjectGalleryLightbox";
import { ProjectPlaceholderArt } from "@/components/projects/ProjectPlaceholderArt";
import { getProjectsData } from "@/lib/data";
import { getProjectCaseStudySections } from "@/lib/markdown";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/project-utils";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const { items } = getProjectsData();
  return items.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { items } = getProjectsData();
  const project = getProjectBySlug(items, slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
    },
  };
}

function renderInlineMarkdown(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-surface-secondary px-1.5 py-0.5 font-mono text-[0.88em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderMarkdownBlocks(content: string) {
  const blocks = content.split(/\n\s*\n/).filter((block) => block.trim().length > 0);

  return blocks.map((block, blockIdx) => {
    const lines = block.split(/\r?\n/).map((line) => line.trim());
    const isUnorderedList = lines.every((line) => /^[-*]\s+/.test(line));
    const isOrderedList = lines.every((line) => /^\d+\.\s+/.test(line));

    if (isUnorderedList) {
      return (
        <ul
          key={blockIdx}
          className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary"
        >
          {lines.map((line, i) => (
            <li key={i}>{renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))}</li>
          ))}
        </ul>
      );
    }

    if (isOrderedList) {
      return (
        <ol
          key={blockIdx}
          className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-ink-secondary"
        >
          {lines.map((line, i) => (
            <li key={i}>{renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={blockIdx} className="text-base leading-relaxed text-ink-secondary">
        {renderInlineMarkdown(lines.join(" "))}
      </p>
    );
  });
}

async function ProjectDetailContent({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const { items } = getProjectsData();
  const project = getProjectBySlug(items, slug);

  if (!project) {
    notFound();
  }

  const caseStudySections = await getProjectCaseStudySections(
    project.caseStudySlug || project.slug,
  );
  const { previous, next } = getAdjacentProjects(items, project.slug);

  const tocItems = [
    ...(caseStudySections.length > 0
      ? caseStudySections.map((sec) => ({ id: sec.id, title: sec.title }))
      : [{ id: "overview", title: "Overview" }]),
    ...(project.techStack && project.techStack.length > 0
      ? [{ id: "tech-stack", title: "Tech Stack" }]
      : []),
    ...(project.gallery && project.gallery.length > 0
      ? [{ id: "gallery", title: "Gallery" }]
      : []),
    ...(project.repositoryUrl || project.demoUrl
      ? [{ id: "links", title: "Repository & Demo Links" }]
      : []),
  ];

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="border-b border-border-subtle pb-10 pt-8 sm:pb-12 sm:pt-12 md:pb-16 md:pt-16">
        <div className="editorial-container">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-ink-muted sm:mt-8">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            {project.status ? (
              <>
                <span>·</span>
                <span className="text-ink-secondary">
                  {project.status}
                </span>
              </>
            ) : null}
          </div>

          <h1 className="mt-3 max-w-4xl font-serif text-3xl font-semibold leading-[1.16] tracking-tight text-ink sm:mt-4 sm:text-5xl sm:leading-[1.06] md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:mt-6 sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-5 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85"
              >
                <span>Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-secondary"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* Cover Visual */}
      <div className="border-b border-border-subtle bg-surface-secondary">
        <div className="editorial-container py-10">
          <div className="relative aspect-[16/9] overflow-hidden border border-border-strong bg-surface">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.title} cover`}
                fill
                sizes="(max-width: 1024px) 100vw, 1140px"
                className="object-cover grayscale transition-[filter] duration-500 hover:grayscale-0"
                priority
              />
            ) : (
              <ProjectPlaceholderArt
                indexNumber={1}
                title={project.title}
                category={project.category}
              />
            )}
          </div>
        </div>
      </div>

      {/* Case Study Content + Table of Contents */}
      <div className="editorial-container pt-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <CaseStudyToc items={tocItems} />
          </aside>

          {/* Main Case Study Body */}
          <div className="space-y-14 lg:col-span-8">
            {caseStudySections.length > 0 ? (
              caseStudySections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-4 border-b border-border-subtle pb-10"
                >
                  <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {renderMarkdownBlocks(section.content)}
                  </div>
                </section>
              ))
            ) : (
              <section
                id="overview"
                className="scroll-mt-28 space-y-4 border-b border-border-subtle pb-10"
              >
                <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                  Overview
                </h2>
                <p className="text-base leading-relaxed text-ink-secondary">
                  {project.shortDescription}
                </p>
              </section>
            )}

            {/* Tech Stack Grouped by Function */}
            {project.techStack && project.techStack.length > 0 ? (
              <section
                id="tech-stack"
                className="scroll-mt-28 border-b border-border-subtle pb-10"
              >
                <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                  Tech Stack
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {project.techStack.map((group) => (
                    <div
                      key={group.group}
                      className="border border-border-subtle p-5"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {group.group}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((tech) => (
                          <li
                            key={tech.name}
                            className="border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink"
                          >
                            {tech.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Gallery with Lightbox */}
            {project.gallery && project.gallery.length > 0 ? (
              <section
                id="gallery"
                className="scroll-mt-28 border-b border-border-subtle pb-10"
              >
                <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                  Gallery
                </h2>
                <ProjectGalleryLightbox media={project.gallery} />
              </section>
            ) : null}

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Adjacent projects"
              className="grid gap-4 pt-4 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/projects/${previous.slug}`}
                  className="border border-border-subtle p-5 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous Project</span>
                  </span>
                  <p className="mt-2 font-serif text-2xl text-ink">
                    {previous.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}`}
                  className="border border-border-subtle p-5 text-right transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                    <span>Next Project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-2 font-serif text-2xl text-ink">
                    {next.title}
                  </p>
                </Link>
              ) : null}
            </nav>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  return (
    <Suspense fallback={<div className="editorial-container py-24" />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
