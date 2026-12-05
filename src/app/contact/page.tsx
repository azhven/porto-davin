import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactFormView } from "@/components/global/ContactFormView";
import { PageHeader } from "@/components/global/PageHeader";
import { SocialIcon } from "@/components/global/SocialIcon";
import { getActiveSocialLinks, getProfileData } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Davin for internships, collaborations, academic discussions, or software engineering opportunities.",
};

export default function ContactPage() {
  const profile = getProfileData();
  const socialLinks = getActiveSocialLinks();
  const hasEmail = profile.email.trim().length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s"
        italicWord="Connect"
        description="Reach out for internships, project collaborations, or technical discussions."
      />

      <section className="py-16 md:py-24">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="border border-border-subtle bg-surface p-6 md:p-10">
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                Send a Message
              </p>
              <ContactFormView />
            </div>
          </div>

          {/* Direct Contact & Social Links */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="border border-border-subtle bg-surface-elevated p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                Direct Channels
              </p>

              <div className="mt-5 space-y-4">
                {hasEmail ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-base text-ink hover:underline hover:underline-offset-4"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                ) : (
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Direct email address will be populated in{" "}
                    <code className="font-mono text-xs text-ink">
                      profile.json
                    </code>{" "}
                    during Content Integration.
                  </p>
                )}
              </div>
            </div>

            <div className="border border-border-subtle bg-surface p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                Social &amp; Technical Profiles
              </p>

              {socialLinks.length > 0 ? (
                <ul className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3.5 text-sm text-ink transition-opacity hover:opacity-75"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-border-subtle bg-surface-elevated text-ink">
                            <SocialIcon id={link.id} className="h-4 w-4" />
                          </span>
                          <div>
                            <span className="font-medium">{link.label}</span>
                            {link.handle ? (
                              <span className="ml-2 font-mono text-xs text-ink-muted">
                                {link.handle}
                              </span>
                            ) : null}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Social links (GitHub, LinkedIn, Instagram) are hidden until
                  their URLs are configured in{" "}
                  <code className="font-mono text-xs text-ink">
                    social-links.json
                  </code>
                  .
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
