"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Check, Lock, ShieldCheck, Sparkles, Zap } from "lucide-react";
import {
  EASE_OUT,
  Reveal,
  SectionHeading,
  Serif,
  SpotlightCard,
} from "@/components/landing/primitives";
import { BUILDER_FIELDS, BUILDER_PROMPT, MARKET_TASKS, SKILL_DNA } from "@/lib/landing/content";
import { cn } from "@/lib/utils";

const REVIEW_CHECKS = [
  "Three responsive page layouts delivered",
  "Dark theme applied across all screens",
  "Components organized with auto-layout",
  "Handoff file shared before the deadline",
];

const PAYOUTS = [
  { amount: 320, to: "kai.base.eth", time: "1.8s" },
  { amount: 600, to: "0x7a1f…e2c4", time: "2.3s" },
  { amount: 180, to: "lena.eth", time: "1.6s" },
  { amount: 750, to: "dev-ola.base.eth", time: "2.0s" },
];

const statusStyles: Record<string, string> = {
  Funded: "bg-[#34d399]/12 text-[#6ee7b7]",
  Open: "bg-[#38bdf8]/12 text-[#7dd3fc]",
  "In review": "bg-[#8b5cf6]/15 text-[#c4b5fd]",
};

type CardCopyProps = {
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  description: string;
};

const CardCopy = ({ icon, iconClass, title, description }: CardCopyProps) => (
  <div>
    <span className={cn("flex size-10 items-center justify-center rounded-xl ring-1", iconClass)}>{icon}</span>
    <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">{title}</h3>
    <p className="mt-2 max-w-md text-[14px] leading-relaxed text-white/50">{description}</p>
  </div>
);

export const FeatureBento = () => (
  <section id="features" aria-labelledby="features-heading" className="relative scroll-mt-24 py-20 sm:py-28">
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-40 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.10),transparent_65%)] blur-2xl"
    />
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading
        id="features-heading"
        eyebrow="Features"
        title={
          <>
            Everything a task needs, <Serif className="text-[1.08em] text-white/90">nothing it doesn&apos;t.</Serif>
          </>
        }
        description="AI that scopes and reviews the work, escrow that protects both sides, and payouts that land in seconds."
      />

      <div className="mt-16 grid gap-4 lg:grid-cols-6">
        <Reveal className="lg:col-span-4">
          <SpotlightCard glow="rgba(139,92,246,0.16)" className="h-full p-6 sm:p-8">
            <div className="grid h-full gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
              <CardCopy
                icon={<Bot className="size-5" aria-hidden />}
                iconClass="bg-[#8b5cf6]/15 text-[#c4b5fd] ring-[#8b5cf6]/30"
                title="AI review in seconds"
                description="Every submission is checked against the acceptance criteria you set - with a transparent score breakdown both sides can see."
              />
              <div className="rounded-2xl border border-white/[0.07] bg-[#0b0b11]/80 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs text-white/40">Acceptance criteria</span>
                  <span className="rounded-full bg-[#8b5cf6]/15 px-2 py-0.5 text-[11px] font-medium text-[#c4b5fd]">
                    Approved · 94
                  </span>
                </div>
                <ul className="space-y-2">
                  {REVIEW_CHECKS.map((check, i) => (
                    <motion.li
                      key={check}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.12, duration: 0.4, ease: EASE_OUT }}
                      className="flex items-center gap-2.5 rounded-lg bg-white/[0.025] px-3 py-2 text-[13px] text-white/75"
                    >
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#34d399]/15 text-[#6ee7b7]">
                        <Check className="size-2.5" strokeWidth={3} aria-hidden />
                      </span>
                      {check}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-2" delay={0.08}>
          <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
            <CardCopy
              icon={<Lock className="size-5" aria-hidden />}
              iconClass="bg-[#ff6a2b]/12 text-[#ff8a5c] ring-[#ff6a2b]/25"
              title="USDC escrow"
              description="Budgets are locked on Base before work starts and released only on approval."
            />
            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0b0b11]/80 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-semibold tabular-nums text-white">450.00</span>
                <span className="text-xs text-white/40">USDC</span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                {["Funded", "Working", "Released"].map((label, i) => (
                  <div key={label} className="flex-1">
                    <div className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#ff6a2b] to-[#ffc46b]"
                        initial={{ width: 0 }}
                        whileInView={{ width: i < 2 ? "100%" : "40%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.4, ease: EASE_OUT }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-white/40">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-2">
          <SpotlightCard glow="rgba(255,196,107,0.14)" className="flex h-full flex-col p-6 sm:p-8">
            <CardCopy
              icon={<Sparkles className="size-5" aria-hidden />}
              iconClass="bg-[#ffc46b]/12 text-[#ffd08a] ring-[#ffc46b]/25"
              title="AI task builder"
              description="Write one sentence. Get scope, budget, deadline, and criteria."
            />
            <div className="mt-8 space-y-3">
              <p className="rounded-2xl rounded-bl-md border border-white/[0.07] bg-[#0b0b11]/80 px-3.5 py-2.5 text-[13px] leading-relaxed text-white/70">
                {BUILDER_PROMPT}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BUILDER_FIELDS.map((field, i) => (
                  <motion.span
                    key={field.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="rounded-full border border-[#ffc46b]/20 bg-[#ffc46b]/[0.08] px-2.5 py-1 text-xs text-[#ffd9a3]"
                  >
                    {field.value}
                  </motion.span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-4" delay={0.08}>
          <SpotlightCard glow="rgba(56,189,248,0.12)" className="h-full p-6 sm:p-8">
            <div className="grid h-full gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">
              <CardCopy
                icon={<Zap className="size-5" aria-hidden />}
                iconClass="bg-[#38bdf8]/12 text-[#7dd3fc] ring-[#38bdf8]/25"
                title="A live, funded marketplace"
                description="Browse tasks that are already paid for. Filter by category, budget, and status, and claim the ones that match your skills."
              />
              <div className="landing-fade-y relative h-56 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0b11]/80">
                <ul className="landing-marquee-y flex flex-col gap-2 p-3">
                  {[...MARKET_TASKS, ...MARKET_TASKS].map((task, i) => (
                    <li
                      key={`${task.title}-${i}`}
                      aria-hidden={i >= MARKET_TASKS.length}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] px-3 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] text-white/85">{task.title}</p>
                        <p className="text-[11px] text-white/35">{task.category}</p>
                      </div>
                      <span className={cn("rounded-md px-2 py-0.5 text-[11px] font-medium", statusStyles[task.status])}>
                        {task.status}
                      </span>
                      <span className="w-[72px] text-right text-[13px] font-medium tabular-nums text-white">
                        {task.budget} <span className="text-white/40">USDC</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-3">
          <SpotlightCard glow="rgba(255,61,110,0.12)" className="h-full p-6 sm:p-8">
            <CardCopy
              icon={<ShieldCheck className="size-5" aria-hidden />}
              iconClass="bg-[#ff3d6e]/12 text-[#ff8fab] ring-[#ff3d6e]/25"
              title="Skill DNA & trust score"
              description="Your reputation is built from verified work, not self-reported profiles - and it follows you to every task."
            />
            <div className="mt-8 flex items-center gap-6 rounded-2xl border border-white/[0.07] bg-[#0b0b11]/80 p-4">
              <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#ff3d6e]/20 to-[#ff6a2b]/10 ring-1 ring-[#ff3d6e]/25">
                <span className="text-xl font-semibold text-white">92</span>
                <span className="text-[9px] uppercase tracking-wider text-white/40">Trust</span>
              </div>
              <div className="flex-1 space-y-2.5">
                {SKILL_DNA.map((skill, i) => (
                  <div key={skill.label} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-[12px] text-white/55">{skill.label}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#ff3d6e] to-[#ff8a5c]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: EASE_OUT }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={0.08}>
          <SpotlightCard glow="rgba(52,211,153,0.14)" className="h-full p-6 sm:p-8">
            <CardCopy
              icon={<ArrowRight className="size-5 -rotate-45" aria-hidden />}
              iconClass="bg-[#34d399]/12 text-[#6ee7b7] ring-[#34d399]/25"
              title="Payouts in seconds"
              description="Approved work settles straight to the worker's wallet on Base. No invoices, no payment terms."
            />
            <ul className="mt-8 space-y-2">
              {PAYOUTS.map((payout, i) => (
                <motion.li
                  key={payout.to}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.05] bg-[#0b0b11]/80 px-3.5 py-2.5 text-[13px]"
                >
                  <span className="font-medium tabular-nums text-[#6ee7b7]">+{payout.amount} USDC</span>
                  <span className="truncate font-mono text-[12px] text-white/45">{payout.to}</span>
                  <span className="text-white/35">{payout.time}</span>
                </motion.li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  </section>
);
