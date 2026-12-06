import type { ReactNode } from "react";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { AchievementsHighlightsSection } from "@/components/home/AchievementsHighlightsSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { CurrentlyExploringSection } from "@/components/home/CurrentlyExploringSection";
import { ExperienceHighlightsSection } from "@/components/home/ExperienceHighlightsSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { GitHubShowcaseSection } from "@/components/home/GitHubShowcaseSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LearningJourneySection } from "@/components/home/LearningJourneySection";
import { SectionTransition } from "@/components/home/SectionTransition";
import { SkillsSection } from "@/components/home/SkillsSection";
import {
  getAchievementsData,
  getActiveSocialLinks,
  getCertificationsData,
  getCurrentlyExploringData,
  getEducationData,
  getExperienceData,
  getGitHubConfig,
  getHomeConfig,
  getJourneyData,
  getProfileData,
  getProjectsData,
  getSkillsData,
} from "@/lib/data";

export default function HomePage() {
  const homeConfig = getHomeConfig();
  const profile = getProfileData();
  const socialLinks = getActiveSocialLinks();
  const education = getEducationData();
  const experience = getExperienceData();
  const skills = getSkillsData();
  const achievements = getAchievementsData();
  const certifications = getCertificationsData();
  const journey = getJourneyData();
  const exploring = getCurrentlyExploringData();
  const projects = getProjectsData();
  const githubConfig = getGitHubConfig();

  const enabledSections = homeConfig.sections.filter((section) => section.enabled);

  return (
    <div>
      {enabledSections.map((section, idx): ReactNode => {
        const displayIndex = String(idx + 1).padStart(2, "0");
        const surfaceClass =
          idx % 2 === 0
            ? "bg-surface text-ink"
            : "section-inverse bg-surface text-ink";

        let content: ReactNode = null;

        switch (section.id) {
          case "hero":
            content = <HeroSection profile={profile} />;
            break;
          case "featured-projects":
            content = (
              <FeaturedProjectsSection
                index={displayIndex}
                projects={projects.items}
                maxItems={section.maxItems}
              />
            );
            break;
          case "about-preview":
            content = (
              <AboutPreviewSection
                index={displayIndex}
                profile={profile}
                education={education.items}
              />
            );
            break;
          case "skills":
            content = (
              <SkillsSection
                index={displayIndex}
                categories={skills.categories}
              />
            );
            break;
          case "experience-highlights":
            content = (
              <ExperienceHighlightsSection
                index={displayIndex}
                items={experience.items}
                maxItems={section.maxItems}
              />
            );
            break;
          case "currently-exploring":
            content = (
              <CurrentlyExploringSection
                index={displayIndex}
                data={exploring}
                maxItems={section.maxItems}
              />
            );
            break;
          case "learning-journey":
            content = (
              <LearningJourneySection
                index={displayIndex}
                items={journey.items}
                maxItems={section.maxItems}
              />
            );
            break;
          case "achievements-highlights":
            content = (
              <AchievementsHighlightsSection
                index={displayIndex}
                achievements={achievements.items}
                certifications={certifications.items}
                maxItems={section.maxItems}
              />
            );
            break;
          case "github-showcase":
            content = (
              <GitHubShowcaseSection
                index={displayIndex}
                config={githubConfig}
              />
            );
            break;
          case "contact-cta":
            content = (
              <ContactCtaSection
                index={displayIndex}
                socialLinks={socialLinks}
              />
            );
            break;
          default:
            return null;
        }

        return (
          <SectionTransition
            key={section.id}
            surfaceClass={surfaceClass}
            sectionIndex={idx}
            isFirst={idx === 0}
          >
            {content}
          </SectionTransition>
        );
      })}
    </div>
  );
}
