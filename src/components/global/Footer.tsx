import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DepLogo } from "@/components/global/DepLogo";
import { SocialIcon } from "@/components/global/SocialIcon";
import type { ProfileData, SocialLinkItem } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileData;
  socialLinks: SocialLinkItem[];
}

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
] as const;

export function Footer({ profile, socialLinks }: FooterProps) {
  const displayName = profile.fullName.trim() || profile.nickname;
  const hasEmail = profile.email.trim().length > 0;
  const copyrightYear = profile.lastUpdated.slice(0, 4) || "2026";

  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="editorial-container pb-36 pt-16 md:pt-20 lg:pb-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Editorial Headline */}
          <div className="md:col-span-6">
            <h2 className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-ink sm:text-6xl">
              Let’s{" "}
              <span className="inline-block bg-ink px-3 py-0.5 text-ink-inverse">
                Connect
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                <DepLogo className="h-5 w-5 text-ink" />
                <span>{profile.wordmark}</span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Contact & Socials
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="block text-ink-secondary transition-colors hover:text-ink"
                >
                  {profile.email}
                </a>
              ) : (
                <p className="text-ink-muted">
                  Direct contact via{" "}
                  <Link
                    href="/contact"
                    className="text-ink underline underline-offset-4"
                  >
                    Contact page
                  </Link>
                </p>
              )}

              {socialLinks.length > 0 ? (
                <ul className="flex flex-wrap items-center gap-2.5 pt-3">
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} (${link.handle || link.url})`}
                        title={link.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-subtle bg-surface-elevated text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-ink-inverse"
                      >
                        <SocialIcon id={link.id} className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pt-2 font-mono text-xs text-ink-muted">
                  Social links will appear once configured.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border-subtle pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {copyrightYear} {displayName} ({profile.wordmark}). All rights
            reserved.
          </p>
          <p>{profile.positioning}</p>
        </div>
      </div>
    </footer>
  );
}
