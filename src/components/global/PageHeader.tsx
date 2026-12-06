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
    <section className="border-b border-border-subtle pb-12 pt-14 md:pb-16 md:pt-20">
      <div className="editorial-container">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            {eyebrow}
          </p>
          {meta ? (
            <p className="font-mono text-xs text-ink-muted">{meta}</p>
          ) : null}
        </div>

        <h1 className="mt-5 font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-ink sm:text-6xl md:text-7xl">
          {title}
          {italicWord ? (
            <span className="ml-3 inline-block bg-ink px-3 py-0.5 text-ink-inverse">
              {italicWord}
            </span>
          ) : null}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
