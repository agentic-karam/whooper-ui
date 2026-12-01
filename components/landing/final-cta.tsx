"use client";

import { ButtonLink, EmberText, Reveal, Serif } from "@/components/landing/primitives";
import { FINAL_CTA_POINTS } from "@/lib/landing/content";

export const FinalCta = () => (
  <section aria-labelledby="final-cta-heading" className="relative px-4 py-20 sm:px-6 sm:py-28">
    <Reveal className="relative mx-auto max-w-6xl">
      <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0b0b10] px-6 py-20 text-center sm:px-12 sm:py-28">
        <div aria-hidden className="landing-aurora landing-aurora--cta absolute left-1/2 top-full h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2" />
        <div aria-hidden className="landing-grid absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        <div className="relative mx-auto max-w-2xl">
          <h2
            id="final-cta-heading"
            className="text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl"
          >
            Your next paycheck is{" "}
            <Serif className="text-[1.08em]">
              <EmberText>one task away.</EmberText>
            </Serif>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-white/55 sm:text-lg">
            Join the marketplace where work is funded up front, reviewed by AI, and paid the moment it&apos;s
            approved.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/marketplace" size="lg" arrow>
              Start earning
            </ButtonLink>
            <ButtonLink href="/tasks/new" size="lg" variant="secondary">
              Post a task
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {FINAL_CTA_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[13px] text-white/50">
                <Icon className="size-3.5 text-[#ff8a5c]" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  </section>
);
