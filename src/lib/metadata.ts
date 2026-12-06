import type { Metadata } from "next";
import { getProfileData } from "@/lib/data";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "http://localhost:3000";
  const normalized = raw.startsWith("http") ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

export function buildBaseMetadata(overrides?: Partial<Metadata>): Metadata {
  const profile = getProfileData();
  const displayName = profile.fullName.trim() || profile.nickname;
  const title = `${displayName} — ${profile.positioning}`;
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${displayName}`,
    },
    description: `${profile.tagline} ${profile.bio}`.trim(),
    openGraph: {
      title,
      description: profile.tagline,
      type: "website",
      locale: "en_US",
      images: profile.profileImage
        ? [{ url: profile.profileImage, alt: displayName }]
        : undefined,
    },
    ...overrides,
  };
}

export function buildPageMetadata(
  pageTitle: string,
  description: string,
  path: string,
): Metadata {
  const profile = getProfileData();
  const displayName = profile.fullName.trim() || profile.nickname;

  return {
    title: pageTitle,
    description,
    openGraph: {
      title: `${pageTitle} | ${displayName}`,
      description,
      url: path,
      type: "website",
      locale: "en_US",
    },
  };
}
