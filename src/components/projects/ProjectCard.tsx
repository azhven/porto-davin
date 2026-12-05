import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectPlaceholderArt } from "@/components/projects/ProjectPlaceholderArt";
import { cn } from "@/lib/cn";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  variant?: "featured" | "grid";
}

export function ProjectCard({
  project,
  index,
  variant = "grid",
}: ProjectCardProps) {
  const isFeatured = variant === "featured";
  const hasCover = Boolean(project.coverImage && project.coverImage.trim());

  return (
    <article
      className={cn(
        "group border border-border-subtle bg-surface transition-colors hover:border-border-strong",
        isFeatured ? "grid md:grid-cols-12" : "flex flex-col",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block overflow-hidden border-border-subtle bg-surface-secondary",
          isFeatured
            ? "aspect-[16/10] border-b md:col-span-7 md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r"
            : "aspect-[16/10] border-b",
        )}
      >
        {hasCover ? (
          <Image
            src={project.coverImage!}
            alt={`${project.title} preview`}
            fill
            className="object-cover grayscale transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
            sizes={
              isFeatured
                ? "(max-width: 768px) 100vw, 60vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
        ) : (
          <ProjectPlaceholderArt
            indexNumber={index + 1}
            title={project.title}
            category={project.category}
          />
        )}
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6",
          isFeatured && "md:col-span-5 md:p-8",
        )}
      >
        <div>
          {/* Minimal Project Metadata: Category + Year (+ optional Status) */}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            <span>{project.category}</span>
            <div className="flex items-center gap-2">
              {project.status ? (
                <span className="border border-border-subtle px-1.5 py-0.5 text-[10px]">
                  {project.status}
                </span>
              ) : null}
              <span>{project.year}</span>
            </div>
          </div>

          <h3
            className={cn(
              "mt-4 font-serif leading-tight text-ink",
              isFeatured ? "text-3xl md:text-4xl" : "text-2xl",
            )}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline hover:underline-offset-4"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-border-subtle flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.mainTechnologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink transition-transform group-hover:translate-x-0.5"
          >
            <span>Read</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
