"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, GitFork, RefreshCw, Star } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import type { GitHubConfigData, GitHubRepository } from "@/types/portfolio";

interface GitHubShowcaseSectionProps {
  index: string;
  config: GitHubConfigData;
}

interface GitHubApiResponse {
  configured: boolean;
  repositories: GitHubRepository[];
  fromCache?: boolean;
  warning?: string;
  error?: string;
}

export function GitHubShowcaseSection({
  index,
  config,
}: GitHubShowcaseSectionProps) {
  const hasReposConfigured =
    config.username.trim().length > 0 && config.featuredRepos.length > 0;

  const [loading, setLoading] = useState(hasReposConfigured);
  const [refreshing, setRefreshing] = useState(false);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const fetchFromApi = useCallback(async (forceRefresh: boolean) => {
    const endpoint = forceRefresh ? "/api/github?refresh=1" : "/api/github";
    const response = await fetch(endpoint);
    const data = (await response.json()) as GitHubApiResponse;
    return { ok: response.ok, data };
  }, []);

  const handleRetry = useCallback(async () => {
    setRefreshing(true);
    if (repositories.length === 0) {
      setLoading(true);
    }
    setError(null);
    setWarning(null);

    try {
      const { ok, data } = await fetchFromApi(true);
      if (!ok || data.error) {
        setError(
          data.error ||
            "Could not load repository metadata from GitHub right now.",
        );
        setRepositories([]);
        return;
      }
      setRepositories(data.repositories || []);
      if (data.warning) {
        setWarning(data.warning);
      }
    } catch {
      setError("Network error while fetching GitHub repositories.");
      setRepositories([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [fetchFromApi, repositories.length]);

  useEffect(() => {
    if (!hasReposConfigured) return;

    let cancelled = false;
    fetchFromApi(false)
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok || data.error) {
          setError(
            data.error ||
              "Could not load repository metadata from GitHub right now.",
          );
          setRepositories([]);
        } else {
          setRepositories(data.repositories || []);
          if (data.warning) {
            setWarning(data.warning);
          }
        }
      })
      .catch(() => {
        if (cancelled) return;
        setError("Network error while fetching GitHub repositories.");
        setRepositories([]);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hasReposConfigured, fetchFromApi]);

  const totalStars = repositories.reduce((sum, repo) => sum + repo.stars, 0);
  const languages = Array.from(
    new Set(repositories.map((repo) => repo.language).filter(Boolean)),
  ) as string[];

  return (
    <section className="border-b border-border-subtle py-16 md:py-24">
      <div className="editorial-container">
        <EditorialReveal>
          <SectionHeader
            index={index}
            eyebrow="Repositories"
            title="GitHub"
            italicWord="Repositories"
            actionLabel={
              hasReposConfigured ? `@${config.username}` : undefined
            }
            actionHref={
              hasReposConfigured
                ? `https://github.com/${config.username}`
                : undefined
            }
          />

          {!hasReposConfigured ? (
            <EditorialEmptyState
              eyebrow="GitHub"
              title="Selected repositories will appear here."
              description="Pinned public repositories from GitHub will be listed here once selected."
            />
          ) : loading ? (
            <div
              className="divide-y divide-border-subtle border-y border-border-subtle"
              aria-busy="true"
            >
              {config.featuredRepos.slice(0, 4).map((repoName) => (
                <div
                  key={repoName}
                  className="grid animate-pulse gap-4 py-7 md:grid-cols-12"
                >
                  <div className="h-6 w-16 bg-surface-secondary md:col-span-2" />
                  <div className="space-y-2 md:col-span-7">
                    <div className="h-7 w-44 bg-surface-secondary" />
                    <div className="h-4 w-72 bg-surface-secondary" />
                  </div>
                  <div className="h-5 w-24 bg-surface-secondary md:col-span-3 md:justify-self-end" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="border border-border-strong bg-surface-elevated p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub API Fallback</span>
              </div>
              <p className="mt-3 text-base text-ink">{error}</p>
              <p className="mt-1 text-sm text-ink-secondary">
                Configured repositories: {config.featuredRepos.join(", ")}
              </p>
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-4 font-mono text-xs uppercase tracking-wider text-ink-inverse transition-opacity hover:opacity-85"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : repositories.length === 0 ? (
            <EditorialEmptyState
              eyebrow="GitHub Showcase — Empty Response"
              title="No matching repositories returned."
              description="Check that the configured repository names exist and are public."
            />
          ) : (
            <div className="space-y-6">
              {/* Editorial Metadata Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 border border-border-subtle bg-surface-elevated px-5 py-3.5 font-mono text-xs text-ink-muted">
                <div className="flex flex-wrap items-center gap-4">
                  <span>
                    <strong className="font-medium text-ink">
                      {String(repositories.length).padStart(2, "0")}
                    </strong>{" "}
                    Public Repos
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Languages:{" "}
                    <strong className="font-medium text-ink">
                      {languages.length > 0 ? languages.join(", ") : "Mixed"}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Total Stars:{" "}
                    <strong className="font-medium text-ink">{totalStars}</strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => void handleRetry()}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{refreshing ? "Syncing..." : "Sync"}</span>
                </button>
              </div>

              {warning ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-border-subtle bg-surface-elevated px-4 py-2.5 font-mono text-xs text-ink-muted">
                  <span>{warning}</span>
                  <button
                    type="button"
                    onClick={() => void handleRetry()}
                    className="inline-flex items-center gap-1.5 text-ink underline underline-offset-4"
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : null}

              {/* Interactive Editorial Repository Ledger */}
              <div className="divide-y divide-border-subtle border-y border-border-subtle">
                {repositories.map((repo, idx) => (
                  <motion.a
                    key={repo.fullName}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative grid items-center gap-4 px-2 py-7 transition-colors hover:bg-surface-elevated md:grid-cols-12 md:px-4"
                  >
                    {/* Left sliding hairline bar on hover */}
                    <span
                      className="absolute inset-y-3 left-0 w-[2px] scale-y-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-y-100"
                      aria-hidden="true"
                    />

                    {/* Index + Language */}
                    <div className="flex items-center gap-4 md:col-span-3">
                      <span className="font-serif text-4xl leading-none text-ink-muted/60 transition-colors group-hover:text-ink">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                        {repo.language || "Repo"}
                      </span>
                    </div>

                    {/* Title + Description */}
                    <div className="md:col-span-6">
                      <h3 className="font-serif text-3xl leading-tight text-ink transition-transform duration-200 group-hover:translate-x-1">
                        {repo.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {repo.description || "Public repository on GitHub."}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-ink-muted">
                        {repo.fullName}
                      </p>
                    </div>

                    {/* Stats + Action */}
                    <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                      <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      </div>

                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-ink-inverse">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
