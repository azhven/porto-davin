import type { Metadata } from "next";
import { AboutAnchorNav } from "@/components/about/AboutAnchorNav";
import { AchievementsAndCertifications } from "@/components/about/AchievementsAndCertifications";
import { ExperienceTimeline } from "@/components/about/ExperienceTimeline";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import { PageHeader } from "@/components/global/PageHeader";
import { PortraitPlaceholder } from "@/components/global/PortraitPlaceholder";
import { SkillsShowcase } from "@/components/global/SkillsShowcase";
import {
  getAchievementsData,
  getCertificationsData,
  getEducationData,
  getExperienceData,
  getProfileData,
  getSkillsData,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, technical skills, organizations, experience timeline, achievements, and certifications.",
};

const ABOUT_SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  // { id: "certifications", label: "Certifications" },
];

export default function AboutPage() {
  const profile = getProfileData();
  const education = getEducationData();
  const experience = getExperienceData();
  const skills = getSkillsData();
  const achievements = getAchievementsData();
  const certifications = getCertificationsData();

  return (
    <>
      <PageHeader
        eyebrow="Profile"
        title="About"
        italicWord={profile.nickname}
        description={`${profile.positioning}. ${profile.tagline}`}
        meta={profile.location || "Diponegoro University"}
      />

      <AboutAnchorNav sections={ABOUT_SECTIONS} />

      {/* 01. Introduction */}
      <section
        id="introduction"
        className="scroll-mt-28 border-b border-border-subtle bg-surface/85 text-ink py-16 md:py-20"
      >
        <div className="editorial-container grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                01/
              </span>
              <span>
                Learning by building,{" "}
                <span className="italic">researching</span>, and collaborating.
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-secondary">
              {profile.bio}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              As an Informatics student, my focus spans software architecture,
              modern web development, applied AI, data systems, and hardware
              experimentation. I treat each project and academic milestone as an
              opportunity to understand how systems work from first principles.
            </p>

            <div className="mt-8 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Core Direction
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Software Engineering, Web Systems, AI &amp; Machine Learning,
                  and practical problem solving.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Career Focus
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Open to internships, research collaboration, competitions, and
                  technical communities.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <PortraitPlaceholder
              src={profile.profileImage}
              name={profile.fullName.trim() || profile.nickname}
              wordmark={profile.wordmark}
              aspectClass="aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* 02. Education */}
      <section
        id="education"
        className="section-inverse scroll-mt-28 border-b border-border-subtle bg-surface/95 text-ink py-16 md:py-20"
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                02/
              </span>
              <span>Education</span>
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Academic Background
            </span>
          </div>

          <div className="mt-10">
            {education.items.length === 0 ? (
              <EditorialEmptyState
                eyebrow="Education Details Pending"
                title="University and study program details to be provided."
                description="Institution name, Informatics study program, academic period, relevant coursework, and campus activities will be populated during Content Integration."
              />
            ) : (
              <div className="space-y-8">
                {education.items.map((edu) => (
                  <article
                    key={edu.id}
                    className="border border-border-subtle bg-surface p-8"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl text-ink">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-base text-ink-secondary">
                          {edu.degree} — {edu.fieldOfStudy}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-ink-muted">
                        {edu.period}
                      </span>
                    </div>

                    {edu.highlights.length > 0 ? (
                      <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-ink-secondary">
                        {edu.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}

                    {edu.relevantCourses.length > 0 ? (
                      <div className="mt-6 border-t border-border-subtle pt-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                          Relevant Coursework
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {edu.relevantCourses.map((course) => (
                            <span
                              key={course}
                              className="rounded-[var(--radius-control)] bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03. Experience */}
      <section
        id="experience"
        className="scroll-mt-28 border-b border-border-subtle bg-surface/85 text-ink py-16 md:py-20"
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                03/
              </span>
              <span>
                Experience <span className="italic">Timeline</span>
              </span>
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Organizations &amp; Activities
            </span>
          </div>

          <div className="mt-10">
            <ExperienceTimeline items={experience.items} />
          </div>
        </div>
      </section>

      {/* 04. Skills */}
      <section
        id="skills"
        className="section-inverse scroll-mt-28 border-b border-border-subtle bg-surface/95 text-ink py-16 md:py-20"
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                04/
              </span>
              <span>
                Skills &amp; <span className="italic">Technologies</span>
              </span>
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Categorized Capabilities
            </span>
          </div>

          <div className="mt-10">
            <SkillsShowcase
              categories={skills.categories}
              layoutIdPrefix="about-skills"
              showDescriptions
              showMarquee={false}
            />
          </div>
        </div>
      </section>

      <AchievementsAndCertifications
        achievements={achievements.items}
        certifications={certifications.items}
        showCertifications={false}
      />
    </>
  );
}
