"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ButtonLink, EASE_OUT, Reveal, SectionHeading, Serif } from "@/components/landing/primitives";
import { AUDIENCES, type AudienceKey } from "@/lib/landing/content";
import { cn } from "@/lib/utils";

const KEYS = Object.keys(AUDIENCES) as AudienceKey[];

export const AudienceTabs = () => {
  const [active, setActive] = useState<AudienceKey>("business");
  const reduceMotion = useReducedMotion();
  const audience = AUDIENCES[active];
  const isBusiness = active === "business";

  return (
    <section id="audiences" aria-labelledby="audiences-heading" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="audiences-heading"
          eyebrow="Two sides, one marketplace"
          title={
            <>
              Built for the people <Serif className="text-[1.08em] text-white/90">posting</Serif> and the people{" "}
              <Serif className="text-[1.08em] text-white/90">doing.</Serif>
            </>
          }
        />

        <Reveal className="mt-12 flex justify-center">
          <div role="tablist" aria-label="Choose your side" className="relative inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
            {KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`audience-tab-${key}`}
                aria-selected={active === key}
                aria-controls="audience-panel"
                onClick={() => setActive(key)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  active === key ? "text-white" : "text-white/50 hover:text-white/80",
                )}
              >
                {active === key && (
                  <motion.span
                    layoutId="audience-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.14] to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{AUDIENCES[key].tab}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div
          id="audience-panel"
          role="tabpanel"
          aria-labelledby={`audience-tab-${active}`}
          className="relative mt-10 overflow-hidden rounded-[28px] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]"
        >
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute -top-40 h-80 w-[600px] rounded-full blur-3xl transition-all duration-700",
              isBusiness ? "-left-20 bg-[#ff6a2b]/15" : "left-[45%] bg-[#34d399]/12",
            )}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:p-12"
            >
              <div className="flex flex-col">
                <h3 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  {audience.title}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-white/55">{audience.description}</p>
                <dl className="mt-8 flex gap-10">
                  {audience.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dd
                        className={cn(
                          "bg-clip-text text-4xl font-semibold tracking-tight text-transparent",
                          isBusiness
                            ? "bg-gradient-to-r from-[#ffc46b] to-[#ff6a2b]"
                            : "bg-gradient-to-r from-[#a7f3d0] to-[#34d399]",
                        )}
                      >
                        {metric.value}
                      </dd>
                      <dt className="mt-1 text-[13px] text-white/45">{metric.label}</dt>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-10">
                  <ButtonLink href={audience.cta.href} size="lg" arrow>
                    {audience.cta.label}
                  </ButtonLink>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {audience.points.map(({ icon: Icon, title, text }) => (
                  <li
                    key={title}
                    className="rounded-2xl border border-white/[0.06] bg-[#0b0b11]/70 p-5 transition-colors hover:border-white/[0.12]"
                  >
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-xl ring-1",
                        isBusiness
                          ? "bg-[#ff6a2b]/12 text-[#ff8a5c] ring-[#ff6a2b]/25"
                          : "bg-[#34d399]/12 text-[#6ee7b7] ring-[#34d399]/25",
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <p className="mt-4 font-medium text-white">{title}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-white/50">{text}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
