"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/landing/glass-card";
import { SectionLabel } from "@/components/landing/section-label";
import { AI_REVIEW_METRICS } from "@/lib/landing/frame-config";
import { glassSectionClass } from "@/lib/landing/tokens";
import { ScoreRing } from "@/components/ui/score-ring";
import { cn } from "@/lib/utils";

const AnimatedMetric = ({
  label,
  value,
  suffix,
  text,
  active,
}: {
  label: string;
  value: number;
  suffix: string;
  text?: string;
  active: boolean;
}) => {
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active || !displayRef.current) return;

    const duration = 1200;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - (1 - t) ** 3;
      const current = value * eased;

      if (displayRef.current) {
        displayRef.current.textContent =
          text ?? `${current.toFixed(1)}${suffix}`;
      }

      if (t < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [active, value, suffix, text]);

  return (
    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 backdrop-blur-md">
      <span className="text-sm text-[var(--text-secondary)]">{label}</span>
      <span
        ref={displayRef}
        className="text-sm font-semibold tabular-nums text-[var(--text-primary)]"
      >
        {text ?? `${value}${suffix}`}
      </span>
    </div>
  );
};

export const AiReviewSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      aria-labelledby="ai-review-heading"
      className="relative px-4 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      <div
        className={cn(
          glassSectionClass,
          "relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2",
        )}
      >
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionLabel className="mb-5">AI review engine</SectionLabel>
          <h2
            id="ai-review-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Every submission gets a second opinion.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <GlassCard padding="lg" className="w-full">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  AI Review Panel
                </p>
                <p className="mt-1 text-lg font-medium text-[var(--text-primary)]">
                  Submission Analysis
                </p>
              </div>
              <ScoreRing score={98} size={80} strokeWidth={6} color="#FA4616" />
            </div>

            <div className="flex flex-col gap-2">
              {AI_REVIEW_METRICS.map((metric) => (
                <AnimatedMetric
                  key={metric.label}
                  label={metric.label}
                  value={metric.value}
                  suffix={metric.suffix}
                  text={"text" in metric ? metric.text : undefined}
                  active={isInView}
                />
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 px-4 py-3">
              <CheckCircle2
                className="size-4 text-[var(--whop-orange)]"
                aria-hidden
              />
              <span className="text-sm font-medium text-[var(--whop-orange)]">
                Recommendation: Approve & release payment
              </span>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
