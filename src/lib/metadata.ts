import type { Metadata } from "next";
import { getProfileData } from "@/lib/data";

export function buildBaseMetadata(overrides?: Partial<Metadata>): Metadata {
  const profile = getProfileData();
  const displayName = profile.fullName.trim() || profile.nickname;
  const title = `${displayName} — ${profile.positioning}`;

  return {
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
