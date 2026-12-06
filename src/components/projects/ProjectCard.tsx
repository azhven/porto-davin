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
        "group overflow-hidden rounded-[var(--radius-control)] border border-border-strong bg-surface transition-colors hover:border-ink/70",
        isFeatured ? "grid md:grid-cols-12" : "flex flex-col",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block aspect-[16/10] overflow-hidden bg-surface-secondary",
          isFeatured
            ? "border-b border-border-subtle md:col-span-7 md:border-b-0 md:border-r"
            : "border-b border-border-subtle",
        )}
      >
        {hasCover ? (
          <Image
            src={project.coverImage!}
            alt={`${project.title} preview`}
            fill
            className="object-cover grayscale-[20%] transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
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
          isFeatured && "gap-6 md:col-span-5 md:p-8",
        )}
      >
        <div>
          {/* Clean Editorial Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <span>{project.category}</span>
            <span>
              {project.status ? `${project.status} · ` : ""}
              {project.year}
            </span>
          </div>

          <h3
            className={cn(
              "mt-4 font-serif font-semibold tracking-tight text-ink",
              isFeatured
                ? "text-2xl leading-[1.35] sm:text-3xl sm:leading-[1.32]"
                : "text-xl leading-[1.38] sm:text-2xl sm:leading-[1.35]",
            )}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-ink-secondary"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-muted">
            {project.mainTechnologies.slice(0, 4).map((tech, techIdx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {techIdx > 0 ? (
                  <span className="text-border-strong" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <span className="text-ink-secondary">{tech}</span>
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink underline decoration-border-strong underline-offset-4 transition-all group-hover:translate-x-0.5 group-hover:decoration-ink"
          >
            <span>{isFeatured ? "Read Case Study" : "Read"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
