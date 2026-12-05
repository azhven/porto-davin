import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicWord,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
      <div>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          <span>{index}</span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-3 font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
          {title}
          {italicWord ? (
            <span className="ml-2.5 font-normal italic text-ink-secondary">
              {italicWord}
            </span>
          ) : null}
        </h2>
      </div>

      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-ink"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
