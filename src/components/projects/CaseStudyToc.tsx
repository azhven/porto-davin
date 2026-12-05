"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface TocItem {
  id: string;
  title: string;
}

interface CaseStudyTocProps {
  items: TocItem[];
}

export function CaseStudyToc({ items }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-22% 0px -65% 0px", threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-28 border border-border-subtle bg-surface-elevated p-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Table of Contents
      </p>
      <nav aria-label="Case study sections" className="mt-4">
        <ol className="space-y-2 text-sm">
          {items.map((item, idx) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "flex items-baseline gap-3 transition-colors",
                    active
                      ? "font-medium text-ink"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <span className="font-mono text-xs text-ink-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
