import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SocialIcon } from "@/components/global/SocialIcon";
import type { SocialLinkItem } from "@/types/portfolio";

interface ContactCtaSectionProps {
  index: string;
  socialLinks: SocialLinkItem[];
}

export function ContactCtaSection({
  index,
  socialLinks,
}: ContactCtaSectionProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="editorial-container">
        <EditorialReveal>
          <div className="grid items-end gap-8 border border-border-subtle bg-surface-elevated p-8 md:grid-cols-12 md:p-14">
            <div className="md:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                {index} — Opportunities
              </p>
              <h2 className="mt-4 font-serif text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl">
                Open for <span className="italic">Collaboration</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
                Available for internships, research teams, and engineering
                projects across AI, Data Science, and IoT systems.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-6 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {socialLinks.length > 0 ? (
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-ink-inverse"
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
