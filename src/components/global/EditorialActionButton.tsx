"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface EditorialActionButtonProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  download?: string;
  className?: string;
}

export function EditorialActionButton({
  href,
  children,
  icon,
  variant = "primary",
  external = false,
  download,
  className,
}: EditorialActionButtonProps) {
  const isGhost = variant === "ghost";

  const baseClass = isGhost
    ? "group relative inline-flex h-11 items-center gap-1.5 px-2 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors duration-200 hover:text-ink"
    : "group relative inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-xl border px-5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]";

  const variantClass =
    variant === "primary"
      ? "border-ink bg-ink text-ink-inverse shadow-sm hover:shadow-md"
      : variant === "secondary"
        ? "border-border-strong bg-surface-elevated text-ink hover:border-ink hover:bg-surface-secondary"
        : "";

  const content = (
    <>
      {/* Subtle diagonal monochrome sheen sweep on primary button hover */}
      {variant === "primary" ? (
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
          aria-hidden="true"
        />
      ) : null}

      <span className="relative z-10">{children}</span>

      {icon ? (
        <span className="relative z-10 inline-flex transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : null}

      {/* Crisp sliding underline for ghost links */}
      {isGhost ? (
        <span
          className="pointer-events-none absolute inset-x-2 bottom-2 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (download || external) {
    return (
      <a
        href={href}
        download={download}
        target={external && !download ? "_blank" : undefined}
        rel={external && !download ? "noopener noreferrer" : undefined}
        className={cn(baseClass, variantClass, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(baseClass, variantClass, className)}>
      {content}
    </Link>
  );
}
