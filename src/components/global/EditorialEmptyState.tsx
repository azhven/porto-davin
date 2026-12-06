import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface EditorialEmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EditorialEmptyState({
  eyebrow = "Content Pending",
  title,
  description,
  actionLabel,
  actionHref,
}: EditorialEmptyStateProps) {
  return (
    <div className="border border-dashed border-border-strong bg-surface-elevated p-8 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl text-ink md:text-3xl">{title}</h3>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          {eyebrow}
        </span>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
        {description}
      </p>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
