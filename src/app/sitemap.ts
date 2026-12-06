import type { MetadataRoute } from "next";
import { getProfileData, getProjectsData } from "@/lib/data";
import { getSiteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const profile = getProfileData();
  const projects = getProjectsData();
  const lastModified = profile.lastUpdated || "2026-12-06";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/journey`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.items.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: projects.lastUpdated || lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
