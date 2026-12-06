export type ThemeMode = "light" | "dark" | "system";

export interface ProfileData {
  fullName: string;
  nickname: string;
  wordmark: string;
  positioning: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  profileImage: string;
  cvPath: string;
  lastUpdated: string;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  handle?: string;
}

export interface SocialLinksData {
  lastUpdated: string;
  items: SocialLinkItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  period: string;
  location?: string;
  highlights: string[];
  relevantCourses: string[];
  activities: string[];
}

export interface EducationData {
  lastUpdated: string;
  items: EducationItem[];
}

export type ExperienceCategory =
  | "Organization"
  | "Committee"
  | "Projects"
  | "Competitions"
  | "Academic Activities"
  | "Training";

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  role: string;
  period: string;
  category: ExperienceCategory;
  featured?: boolean;
  highlights: string[];
  description?: string;
  image?: string;
  markdownSlug?: string;
}

export interface ExperienceData {
  lastUpdated: string;
  items: ExperienceItem[];
}

export type SkillCategoryName =
  | "Programming Languages"
  | "Web Development"
  | "AI & Machine Learning"
  | "Data & Database"
  | "IoT & Embedded Systems"
  | "Tools & Platforms";

export interface SkillItem {
  name: string;
  logoPath?: string;
  description?: string;
  projectSlugs?: string[];
}

export interface SkillCategory {
  category: SkillCategoryName;
  items: SkillItem[];
}

export interface SkillsData {
  lastUpdated: string;
  categories: SkillCategory[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
  category: string;
  description?: string;
  image?: string;
  documentationUrl?: string;
  featured?: boolean;
}

export interface AchievementsData {
  lastUpdated: string;
  items: AchievementItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  credentialUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface CertificationsData {
  lastUpdated: string;
  items: CertificationItem[];
}

export type JourneyItemType =
  | "Course"
  | "Certification"
  | "Bootcamp"
  | "Competition"
  | "Training"
  | "Academic Milestone"
  | "Exploration";

export interface JourneyItem {
  id: string;
  title: string;
  type: JourneyItemType;
  date: string;
  organization?: string;
  summary: string;
  takeaways?: string[];
  tags?: string[];
}

export interface JourneyData {
  lastUpdated: string;
  items: JourneyItem[];
}

export interface CurrentlyExploringTopic {
  id: string;
  title: string;
  description: string;
  status: string;
  isPrimary?: boolean;
}

export interface CurrentlyExploringData {
  lastUpdated: string;
  topics: CurrentlyExploringTopic[];
  additionalTags: string[];
}

export type ProjectCategory =
  | "Web Development"
  | "AI & Machine Learning"
  | "IoT & Embedded Systems"
  | "Data & Database"
  | "Academic Projects";

export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Archived"
  | "Experimental";

export interface ProjectTechGroup {
  group:
    | "Frontend"
    | "Backend"
    | "Database"
    | "AI / Machine Learning"
    | "IoT"
    | "Tools";
  items: {
    name: string;
    logoPath?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  year: string;
  date: string;
  featured: boolean;
  status?: ProjectStatus;
  mainTechnologies: string[];
  keywords?: string[];
  coverImage?: string;
  gallery?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  repositoryUrl?: string;
  demoUrl?: string;
  techStack?: ProjectTechGroup[];
  caseStudySlug?: string;
}

export interface ProjectsData {
  lastUpdated: string;
  items: ProjectItem[];
}

export type HomeSectionId =
  | "hero"
  | "featured-projects"
  | "about-preview"
  | "skills"
  | "experience-highlights"
  | "currently-exploring"
  | "learning-journey"
  | "achievements-highlights"
  | "github-showcase"
  | "contact-cta";

export interface HomeSectionConfig {
  id: HomeSectionId;
  label: string;
  enabled: boolean;
  order: number;
  maxItems?: number;
}

export interface HomeConfigData {
  lastUpdated: string;
  sections: HomeSectionConfig[];
}

export interface GitHubConfigData {
  lastUpdated: string;
  username: string;
  featuredRepos: string[];
  cacheTtlSeconds: number;
}

export interface GitHubRepository {
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  url: string;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface ProjectCaseStudySection {
  id: string;
  title: string;
  content: string;
}
