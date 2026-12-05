import profileJson from "@/data/profile.json";
import socialLinksJson from "@/data/social-links.json";
import educationJson from "@/data/education.json";
import experienceJson from "@/data/experience.json";
import skillsJson from "@/data/skills.json";
import achievementsJson from "@/data/achievements.json";
import certificationsJson from "@/data/certifications.json";
import journeyJson from "@/data/journey.json";
import currentlyExploringJson from "@/data/currently-exploring.json";
import projectsJson from "@/data/projects.json";
import homeConfigJson from "@/data/home-config.json";
import githubReposJson from "@/data/github-repos.json";

import type {
  AchievementsData,
  CertificationsData,
  CurrentlyExploringData,
  EducationData,
  ExperienceData,
  GitHubConfigData,
  HomeConfigData,
  JourneyData,
  ProfileData,
  ProjectsData,
  SkillsData,
  SocialLinksData,
} from "@/types/portfolio";

export function getProfileData(): ProfileData {
  return profileJson as ProfileData;
}

export function getSocialLinksData(): SocialLinksData {
  return socialLinksJson as SocialLinksData;
}

export function getActiveSocialLinks() {
  return getSocialLinksData().items.filter((item) => item.url.trim().length > 0);
}

export function getEducationData(): EducationData {
  return educationJson as EducationData;
}

export function getExperienceData(): ExperienceData {
  return experienceJson as ExperienceData;
}

export function getSkillsData(): SkillsData {
  return skillsJson as SkillsData;
}

export function getAchievementsData(): AchievementsData {
  return achievementsJson as AchievementsData;
}

export function getCertificationsData(): CertificationsData {
  return certificationsJson as CertificationsData;
}

export function getJourneyData(): JourneyData {
  return journeyJson as JourneyData;
}

export function getCurrentlyExploringData(): CurrentlyExploringData {
  return currentlyExploringJson as CurrentlyExploringData;
}

export function getProjectsData(): ProjectsData {
  return projectsJson as ProjectsData;
}

export function getHomeConfig(): HomeConfigData {
  const config = homeConfigJson as HomeConfigData;
  return {
    ...config,
    sections: [...config.sections].sort((a, b) => a.order - b.order),
  };
}

export function getGitHubConfig(): GitHubConfigData {
  return githubReposJson as GitHubConfigData;
}
