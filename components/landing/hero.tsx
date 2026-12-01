"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Banknote, Bot } from "lucide-react";
import { LifecycleDemo } from "@/components/landing/lifecycle-demo";
import {
  ButtonLink,
  CountUp,
  EASE_OUT,
  EmberText,
  Eyebrow,
  Serif,
} from "@/components/landing/primitives";
import { HERO_STATS, TRUST_POINTS } from "@/lib/landing/content";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: EASE_OUT },
});

export const Hero = () => {
  const reduceMotion = useReducedMotion();
  const motionProps = (delay: number) => (reduceMotion ? {} : fadeUp(delay));

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 sm:pt-40">
      <HeroBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div {...motionProps(0)}>
            <Eyebrow>Live on Base · Payouts in USDC</Eyebrow>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...motionProps(0.08)}
            className="mt-7 text-balance text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-[5.25rem]"
          >
            Work, verified by AI.
            <br />
            Paid in{" "}
            <Serif className="pr-2 text-[1.08em]">
              <EmberText>seconds.</EmberText>
            </Serif>
          </motion.h1>

          <motion.p
            {...motionProps(0.16)}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/55 sm:text-lg"
          >
            The task marketplace where businesses fund work into escrow, workers deliver, AI reviews
            every submission, and USDC settles on-chain the moment it&apos;s approved.
          </motion.p>

          <motion.div {...motionProps(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/marketplace" size="lg" arrow>
              Start earning
            </ButtonLink>
            <ButtonLink href="/tasks/new" size="lg" variant="secondary">
              Post a task
            </ButtonLink>
          </motion.div>

          <motion.ul
            {...motionProps(0.32)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
            aria-label="Platform guarantees"
          >
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5 text-[13px] text-white/45">
                <Icon className="size-3.5 text-white/35" aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 48, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE_OUT }}
          className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <div
            aria-hidden
            className="absolute -inset-x-10 -top-10 bottom-10 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(255,106,43,0.22),transparent_65%)] blur-2xl"
          />
          <div
            aria-hidden
            className="absolute -inset-px rounded-[23px] bg-gradient-to-b from-white/20 via-white/[0.04] to-transparent"
          />
          <div className="relative">
            <LifecycleDemo />
          </div>

          <FloatingChip
            className="-top-7 left-10 hidden lg:flex"
            delay={0}
            icon={<Bot className="size-4" aria-hidden />}
            iconClass="bg-[#8b5cf6]/20 text-[#c4b5fd]"
            title="AI score 94/100"
            subtitle="Passed all checks"
          />
          <FloatingChip
            className="-bottom-7 right-10 hidden lg:flex"
            delay={1.2}
            icon={<Banknote className="size-4" aria-hidden />}
            iconClass="bg-[#34d399]/15 text-[#6ee7b7]"
            title="+450 USDC"
            subtitle="Received · 2.1s"
          />
        </motion.div>

        <dl className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:mt-20 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="bg-[#09090d] px-5 py-6 text-center sm:px-6 sm:py-7">
              <dt className="text-[13px] text-white/45">{stat.label}</dt>
              <dd className="mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <CountUp
                  value={stat.value}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

type FloatingChipProps = {
  className: string;
  delay: number;
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  subtitle: string;
};

const FloatingChip = ({ className, delay, icon, iconClass, title, subtitle }: FloatingChipProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={`absolute z-10 items-center gap-3 rounded-2xl border border-white/10 bg-[#111118]/85 py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay: 1 + delay * 0.3, duration: 0.5 },
        scale: { delay: 1 + delay * 0.3, duration: 0.5 },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      <span className={`flex size-9 items-center justify-center rounded-xl ${iconClass}`}>{icon}</span>
      <span>
        <span className="block text-sm font-medium text-white">{title}</span>
        <span className="block text-xs text-white/45">{subtitle}</span>
      </span>
    </motion.div>
  );
};

const HeroBackdrop = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0">
    <div className="landing-grid absolute inset-0" />
    <div className="landing-aurora absolute left-1/2 top-[-18%] h-[720px] w-[1100px] -translate-x-1/2" />
    <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#07070a] to-transparent" />
  </div>
);
