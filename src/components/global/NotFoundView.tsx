"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function NotFoundView() {
  return (
    <section className="editorial-grid-bg flex flex-1 items-center py-24 md:py-32">
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            Error — Resource Not Found
          </p>
          <h1 className="mt-4 font-serif text-8xl leading-none tracking-tight text-ink sm:text-9xl">
            404
          </h1>
          <p className="mt-6 font-serif text-2xl italic text-ink-secondary sm:text-3xl">
            This route drifted outside the portfolio index.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The page you requested does not exist, may have been moved, or has
            not been published yet.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
