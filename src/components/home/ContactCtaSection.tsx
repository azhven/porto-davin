"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EditorialActionButton } from "@/components/global/EditorialActionButton";
import { EditorialReveal } from "@/components/global/EditorialReveal";
import { SocialIcon } from "@/components/global/SocialIcon";
import type { SocialLinkItem } from "@/types/portfolio";

interface ContactCtaSectionProps {
  index: string;
  socialLinks: SocialLinkItem[];
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactCtaSection({
  index,
  socialLinks,
}: ContactCtaSectionProps) {
  const blockRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(blockRef, { once: true, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();
  const shown = Boolean(prefersReducedMotion || inView);

  return (
    <section className="py-20 md:py-28">
      <div className="editorial-container">
        <EditorialReveal>
          <div
            ref={blockRef}
            className="grid items-end gap-8 rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated p-8 md:grid-cols-12 md:p-14"
          >
            <div className="min-w-0 md:col-span-8">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-baseline sm:gap-3">
                <motion.span
                  initial={false}
                  animate={shown ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted sm:text-sm"
                >
                  {index}/
                </motion.span>
                <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-2 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl md:text-7xl">
                  {["Open", "for"].map((word, idx) => (
                  <span key={word} className="inline-block overflow-hidden">
                    <motion.span
                      initial={false}
                      animate={
                        shown
                          ? { y: "0%", opacity: 1 }
                          : { y: "100%", opacity: 0 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: 0.05 + idx * 0.06,
                        ease: EDITORIAL_EASE,
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}

                <span className="inline-block overflow-hidden">
                  <motion.span
                    initial={false}
                    animate={
                      shown
                        ? { y: "0%", opacity: 1 }
                        : { y: "100%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.52,
                      delay: 0.18,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block bg-ink px-3 py-0.5 text-ink-inverse"
                  >
                    Collaboration
                  </motion.span>
                </span>
              </h2>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
                Available for internships, research teams, and engineering
                projects across AI, Data Science, and IoT systems.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
              <EditorialActionButton
                href="/contact"
                variant="primary"
                className="px-6"
                icon={
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                }
              >
                Start a Conversation
              </EditorialActionButton>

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
