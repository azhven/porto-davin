interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  meta?: string;
}

export function PageHeader({
  eyebrow,
  title,
  italicWord,
  description,
  meta,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border-subtle pb-10 pt-8 sm:pt-14 md:pb-16 md:pt-20">
      <div className="editorial-container">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-2 font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            <span>{title}</span>
            {italicWord ? (
              <span className="inline-block bg-ink px-3 py-0.5 text-ink-inverse">
                {italicWord}
              </span>
            ) : null}
          </h1>

          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {meta ? `${eyebrow} · ${meta}` : eyebrow}
          </span>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
