"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand } from "lucide-react";
import { EditorialEmptyState } from "@/components/global/EditorialEmptyState";
import {
  ImageLightboxModal,
  type LightboxImageItem,
} from "@/components/global/ImageLightboxModal";
import { cn } from "@/lib/cn";
import type { AchievementItem, CertificationItem } from "@/types/portfolio";

interface AchievementsAndCertificationsProps {
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  embedded?: boolean;
  showCertifications?: boolean;
}

export function AchievementsAndCertifications({
  achievements,
  certifications,
  embedded = false,
  showCertifications = true,
}: AchievementsAndCertificationsProps) {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const years = useMemo(() => {
    const set = new Set<string>();
    achievements.forEach((item) => item.year && set.add(item.year));
    if (showCertifications) {
      certifications.forEach((cert) => cert.year && set.add(cert.year));
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [achievements, certifications, showCertifications]);

  const filteredAchievements = useMemo(() => {
    if (selectedYear === "All") return achievements;
    return achievements.filter((item) => item.year === selectedYear);
  }, [achievements, selectedYear]);

  const filteredCertifications = useMemo(() => {
    if (selectedYear === "All") return certifications;
    return certifications.filter((cert) => cert.year === selectedYear);
  }, [certifications, selectedYear]);

  const openImagePreview = (item: LightboxImageItem) => {
    setLightboxItems([item]);
    setLightboxIndex(0);
  };

  return (
    <>
      {years.length > 0 ? (
        <div className="border-b border-border-subtle bg-surface-elevated">
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 py-4",
              embedded ? "px-6" : "editorial-container",
            )}
          >
            <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Filter by Year:
            </span>
            <button
              type="button"
              onClick={() => setSelectedYear("All")}
              aria-pressed={selectedYear === "All"}
              className={cn(
                "rounded-[var(--radius-control)] border px-3 py-1 font-mono text-xs transition-colors",
                selectedYear === "All"
                  ? "border-ink bg-ink text-ink-inverse"
                  : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink",
              )}
            >
              All
            </button>
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                aria-pressed={selectedYear === year}
                className={cn(
                  "rounded-[var(--radius-control)] border px-3 py-1 font-mono text-xs transition-colors",
                  selectedYear === year
                    ? "border-ink bg-ink text-ink-inverse"
                    : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink",
                )}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* 05. Achievements */}
      <section
        id="achievements"
        className="scroll-mt-28 border-b border-border-subtle bg-surface/85 text-ink py-16 md:py-20"
      >
        <div className={embedded ? "" : "editorial-container"}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                05/
              </span>
              <span>Achievements</span>
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Competitions &amp; Awards
            </span>
          </div>

          <div className="mt-10">
            {achievements.length === 0 ? (
              <EditorialEmptyState
                eyebrow="Achievements"
                title="Competitions, awards, and academic accomplishments."
                description="Competition honors and academic achievements will be listed here."
              />
            ) : filteredAchievements.length === 0 ? (
              <EditorialEmptyState
                eyebrow="No Results for Year"
                title={`No achievements recorded for ${selectedYear}.`}
                description="Select another year or reset to All to inspect all entries."
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredAchievements.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                        <span>{item.category}</span>
                        <span>{item.year}</span>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-secondary">
                        {item.organizer}
                      </p>
                      {item.description ? (
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-border-subtle">
                      {item.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            openImagePreview({
                              src: item.image!,
                              alt: `${item.title} certificate or documentation`,
                              caption: `${item.title} — ${item.organizer} (${item.year})`,
                            })
                          }
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
                        >
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview Image</span>
                        </button>
                      ) : null}

                      {item.documentationUrl ? (
                        <a
                          href={item.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink-secondary underline underline-offset-4 hover:text-ink"
                        >
                          <span>Documentation</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 06. Certifications (hidden temporarily when showCertifications is false) */}
      {showCertifications ? (
        <section
          id="certifications"
          className="section-inverse scroll-mt-28 bg-surface/95 text-ink py-16 md:py-20"
        >
        <div className={embedded ? "" : "editorial-container"}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="flex items-baseline gap-3 font-serif text-4xl text-ink sm:text-5xl">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
                06/
              </span>
              <span>Certifications</span>
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Courses, Bootcamps &amp; Training
            </span>
          </div>

          <div className="mt-10">
            {certifications.length === 0 ? (
              <EditorialEmptyState
                eyebrow="Certifications"
                title="Certificates and completed training programs."
                description="Certificates, bootcamps, and technical courses will appear here."
              />
            ) : filteredCertifications.length === 0 ? (
              <EditorialEmptyState
                eyebrow="No Results for Year"
                title={`No certifications recorded for ${selectedYear}.`}
                description="Select another year or reset to All to inspect all entries."
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredCertifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-6"
                  >
                    <div>
                      {cert.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            openImagePreview({
                              src: cert.image!,
                              alt: `${cert.title} certificate`,
                              caption: `${cert.title} — ${cert.institution} (${cert.year})`,
                            })
                          }
                          className="group relative mb-5 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-control)] bg-surface-secondary"
                        >
                          <Image
                            src={cert.image}
                            alt={`${cert.title} certificate`}
                            fill
                            className="object-cover grayscale transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ) : null}

                      <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                        <span>Certification</span>
                        <span>{cert.year}</span>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-ink">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-secondary">
                        {cert.institution}
                      </p>
                    </div>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1 border-t border-border-subtle pt-4 font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
        </section>
      ) : null}

      <ImageLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
