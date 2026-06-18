"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GlassCard } from "@/components/landing/glass-card";
import { SectionLabel } from "@/components/landing/section-label";
import { HOW_IT_WORKS_STEPS } from "@/lib/landing/frame-config";
import { glassSectionClass } from "@/lib/landing/tokens";
import { cn } from "@/lib/utils";

export const HowItWorksSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className="relative px-4 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <SectionLabel className="mb-5">How it works</SectionLabel>
          <h2
            id="how-it-works-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Turn ideas into income.
          </h2>
        </motion.div>

        <div
          className={cn(
            glassSectionClass,
            "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
          )}
        >
          {HOW_IT_WORKS_STEPS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
            >
              <GlassCard
                padding="lg"
                hover
                className="h-full border-white/8 bg-transparent shadow-none"
              >
                <span className="mb-4 flex size-10 items-center justify-center rounded-xl border border-[var(--whop-orange)]/25 bg-[var(--whop-orange)]/10 text-sm font-semibold text-[var(--whop-orange)]">
                  {item.step}
                </span>
                <h3 className="mb-2 text-lg font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
