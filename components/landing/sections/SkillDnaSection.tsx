"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { GlassCard } from "@/components/landing/glass-card";
import { SectionLabel } from "@/components/landing/section-label";
import { SKILL_DNA_SKILLS } from "@/lib/landing/frame-config";
import { glassSectionClass } from "@/lib/landing/tokens";
import { cn } from "@/lib/utils";

export const SkillDnaSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const chartData = SKILL_DNA_SKILLS.map((skill) => ({
    skill: skill.name,
    value: isInView ? skill.value : 0,
  }));

  return (
    <section
      ref={ref}
      aria-labelledby="skill-dna-heading"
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
          <SectionLabel className="mb-5">Skill DNA</SectionLabel>
          <h2
            id="skill-dna-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Your work becomes your reputation.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
            Every completed task builds your verified skill profile. Higher
            scores unlock premium opportunities and better rates.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <GlassCard padding="lg">
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius="75%"
                >
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: "#b4b4b4", fontSize: 12 }}
                  />
                  <Radar
                    name="Skill Level"
                    dataKey="value"
                    stroke="#FA4616"
                    fill="#FA4616"
                    fillOpacity={0.18}
                    strokeWidth={2}
                    isAnimationActive
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SKILL_DNA_SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-center backdrop-blur-md"
                >
                  <p className="text-xs text-[var(--text-muted)]">
                    {skill.name}
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-[var(--whop-orange)]">
                    {skill.value}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
