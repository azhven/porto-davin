import { NextResponse } from "next/server";
import { getGitHubConfig } from "@/lib/data";
import type { GitHubRepository } from "@/types/portfolio";

interface GitHubCacheEntry {
  key: string;
  fetchedAt: number;
  repositories: GitHubRepository[];
}

interface RawGitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

let memoryCache: GitHubCacheEntry | null = null;
const MIN_REFRESH_COOLDOWN_MS = 60 * 1000;
const GITHUB_FETCH_TIMEOUT_MS = 8000;
const VALID_REPO_SLUG = /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/;

export async function GET(request: Request) {
  const config = getGitHubConfig();
  const username = (process.env.GITHUB_USERNAME || config.username).trim();
  const featuredRepos = config.featuredRepos
    .map((repo) => repo.trim())
    .filter(Boolean);

  if (!username || featuredRepos.length === 0) {
    return NextResponse.json({
      configured: false,
      repositories: [] as GitHubRepository[],
      fromCache: false,
    });
  }

  const url = new URL(request.url);
  const forceRefresh = url.searchParams.get("refresh") === "1";
  const cacheKey = `${username}:${featuredRepos.join(",")}`;
  const ttlMs = Math.max(config.cacheTtlSeconds || 3600, 60) * 1000;
  const now = Date.now();

  const cacheAgeMs = memoryCache ? now - memoryCache.fetchedAt : Infinity;
  const isSameCache = Boolean(memoryCache && memoryCache.key === cacheKey);

  // Enforce cooldown on ?refresh=1 to prevent unauthenticated GitHub API quota exhaustion
  if (
    isSameCache &&
    memoryCache &&
    ((!forceRefresh && cacheAgeMs < ttlMs) ||
      (forceRefresh && cacheAgeMs < MIN_REFRESH_COOLDOWN_MS))
  ) {
    return NextResponse.json({
      configured: true,
      repositories: memoryCache.repositories,
      fromCache: true,
    });
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "davin-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const results = await Promise.all(
      featuredRepos.map(async (repoEntry) => {
        const slug = repoEntry.includes("/")
          ? repoEntry
          : `${username}/${repoEntry}`;

        if (!VALID_REPO_SLUG.test(slug)) {
          throw new Error("Invalid repository slug");
        }

        const response = await fetch(`https://api.github.com/repos/${slug}`, {
          headers,
          cache: "no-store",
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        });

        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }

        const raw = (await response.json()) as RawGitHubRepo;
        const mapped: GitHubRepository = {
          name: raw.name,
          fullName: raw.full_name,
          description: raw.description,
          language: raw.language,
          url: raw.html_url,
          stars: raw.stargazers_count,
          forks: raw.forks_count,
          updatedAt: raw.updated_at,
        };
        return mapped;
      }),
    );

    memoryCache = {
      key: cacheKey,
      fetchedAt: now,
      repositories: results,
    };

    return NextResponse.json({
      configured: true,
      repositories: results,
      fromCache: false,
    });
  } catch {
    if (memoryCache && memoryCache.key === cacheKey) {
      return NextResponse.json({
        configured: true,
        repositories: memoryCache.repositories,
        fromCache: true,
        warning:
          "Live GitHub API request failed; showing cached repository metadata.",
      });
    }

    return NextResponse.json(
      {
        configured: true,
        repositories: [] as GitHubRepository[],
        fromCache: false,
        error:
          "Unable to reach the GitHub API right now. Please retry in a moment.",
      },
      { status: 502 },
    );
  }
}
