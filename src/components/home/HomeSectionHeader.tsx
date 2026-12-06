import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface HomeSectionHeaderProps {
  indexNumber: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function HomeSectionHeader({
  indexNumber,
  eyebrow,
  title,
  italicWord,
  ctaLabel,
  ctaHref,
}: HomeSectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
      <div>
        <h2 className="flex flex-wrap items-baseline gap-x-3 font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm">
            {indexNumber}/
          </span>
          <span>
            {title}
            {italicWord ? (
              <span className="ml-2.5 font-normal italic text-ink-secondary">
                {italicWord}
              </span>
            ) : null}
          </span>
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted md:inline">
          {eyebrow}
        </span>
        {ctaLabel && ctaHref ? (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-opacity hover:opacity-70"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
