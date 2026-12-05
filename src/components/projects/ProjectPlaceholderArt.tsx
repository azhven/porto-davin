import { cn } from "@/lib/cn";

interface ProjectPlaceholderArtProps {
  indexNumber: number;
  title: string;
  category: string;
  className?: string;
}

export function ProjectPlaceholderArt({
  indexNumber,
  title,
  category,
  className,
}: ProjectPlaceholderArtProps) {
  const num = String(indexNumber).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface-secondary p-6",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-border-strong"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-6 h-px w-20 bg-border-strong"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
        <span>Case {num}</span>
        <span>{category}</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p className="font-serif text-5xl leading-none tracking-tight text-ink/20 sm:text-6xl">
          {num}
        </p>
        <p className="mt-2 line-clamp-2 font-serif text-2xl leading-tight text-ink">
          {title}
        </p>
      </div>

      <div className="relative z-10 border-t border-border-subtle pt-3 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
        Visual Preview Placeholder
      </div>
    </div>
  );
}
