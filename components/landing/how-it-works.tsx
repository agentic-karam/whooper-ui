"use client";

import { Reveal, SectionHeading, Serif, SpotlightCard } from "@/components/landing/primitives";
import { HOW_IT_WORKS } from "@/lib/landing/content";
import { cn } from "@/lib/utils";

const accentStyles = {
  ember: { icon: "text-[#ff8a5c] bg-[#ff6a2b]/12 ring-[#ff6a2b]/25", glow: "rgba(255,106,43,0.16)", line: "from-[#ff6a2b]" },
  gold: { icon: "text-[#ffd08a] bg-[#ffc46b]/12 ring-[#ffc46b]/25", glow: "rgba(255,196,107,0.14)", line: "from-[#ffc46b]" },
  violet: { icon: "text-[#c4b5fd] bg-[#8b5cf6]/15 ring-[#8b5cf6]/30", glow: "rgba(139,92,246,0.16)", line: "from-[#8b5cf6]" },
  emerald: { icon: "text-[#6ee7b7] bg-[#34d399]/12 ring-[#34d399]/25", glow: "rgba(52,211,153,0.14)", line: "from-[#34d399]" },
} as const;

export const HowItWorks = () => (
  <section id="how-it-works" aria-labelledby="how-heading" className="relative scroll-mt-24 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading
        id="how-heading"
        eyebrow="How it works"
        title={
          <>
            From brief to payout, <Serif className="text-[1.08em] text-white/90">without the back-and-forth.</Serif>
          </>
        }
        description="Four steps, one flow. Every task is funded before work starts and paid the moment it passes review."
      />

      <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS.map((step, i) => {
          const accent = accentStyles[step.accent];
          const Icon = step.icon;
          return (
            <Reveal as="li" key={step.step} delay={i * 0.08} className="h-full">
                <SpotlightCard glow={accent.glow} className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className={cn("flex size-11 items-center justify-center rounded-2xl ring-1", accent.icon)}>
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-white/25">{step.step}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/50">{step.description}</p>
                  <div className={cn("mt-6 h-px w-12 bg-gradient-to-r to-transparent", accent.line)} aria-hidden />
                </SpotlightCard>
            </Reveal>
          );
        })}
      </ol>
    </div>
  </section>
);
