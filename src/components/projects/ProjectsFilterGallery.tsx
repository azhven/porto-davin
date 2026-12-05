"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PROJECT_CATEGORIES } from "@/lib/project-utils";
import { cn } from "@/lib/cn";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectsFilterGalleryProps {
  projects: ProjectItem[];
}

export function ProjectsFilterGallery({
  projects,
}: ProjectsFilterGalleryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<
    ProjectCategory[]
  >([]);

  const toggleCategory = (category: ProjectCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategories([]);
  };

  const hasActiveFilters =
    query.trim().length > 0 || selectedCategories.length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(project.category);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.shortDescription,
        project.category,
        ...project.mainTechnologies,
        ...(project.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [projects, query, selectedCategories]);

  const featured = filtered.filter((project) => project.featured);
  const regular = filtered.filter((project) => !project.featured);

  return (
    <>
      {/* Search & Multi-Select Category Filter Bar */}
      <section className="border-b border-border-subtle bg-surface-elevated">
        <div className="editorial-container space-y-4 py-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Keyword Search */}
            <div className="relative w-full md:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <label htmlFor="project-search-input" className="sr-only">
                Search projects by keyword or technology
              </label>
              <input
                id="project-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, description, or technology..."
                className="h-10 w-full rounded-[var(--radius-control)] border border-border-strong bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted transition-colors hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs text-ink-muted" role="status">
                Showing {filtered.length} of {projects.length}{" "}
                {projects.length === 1 ? "project" : "projects"}
              </p>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-border-strong px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-surface-secondary"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Multi-Select Categories */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Categories:
            </span>
            {PROJECT_CATEGORIES.map((category) => {
              const selected = selectedCategories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleCategory(category)}
                  className={cn(
                    "rounded-[var(--radius-control)] border px-3 py-1.5 font-mono text-xs transition-colors",
                    selected
                      ? "border-ink bg-ink text-ink-inverse"
                      : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Results */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          {projects.length === 0 ? (
            <EditorialEmptyState
              eyebrow="Projects"
              title="No projects published yet."
              description="Project case studies will appear here as they are documented and added."
              actionLabel="About Davin"
              actionHref="/about"
            />
          ) : filtered.length === 0 ? (
            <div className="border border-dashed border-border-strong bg-surface-elevated p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                No Matching Projects
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">
                No projects match your current search or filters.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                Try another keyword or clear the active category filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-5 font-mono text-xs uppercase tracking-wider text-ink-inverse transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {featured.length > 0 ? (
                <div className="space-y-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                    Featured Work
                  </p>
                  <div className="space-y-6">
                    {featured.map((project, idx) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={idx}
                        variant="featured"
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {regular.length > 0 ? (
                <div className="space-y-6">
                  {featured.length > 0 ? (
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                      All Projects
                    </p>
                  ) : null}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {regular.map((project, idx) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={featured.length + idx}
                        variant="grid"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
