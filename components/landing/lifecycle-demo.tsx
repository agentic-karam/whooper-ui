"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  FileArchive,
  Link2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EASE_OUT } from "@/components/landing/primitives";
import { BUILDER_FIELDS, BUILDER_PROMPT, DEMO_TASK, LIFECYCLE_STAGES } from "@/lib/landing/content";
import { cn } from "@/lib/utils";

const STAGE_MS = 3400;

export const LifecycleDemo = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % LIFECYCLE_STAGES.length), STAGE_MS);
    return () => clearTimeout(id);
  }, [active, paused, reduceMotion]);

  const stage = LIFECYCLE_STAGES[active];

  return (
    <div
      className="relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0c0c12]/90 shadow-[0_40px_120px_-30px_rgba(250,70,22,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white/[0.04] px-3 py-1 text-[11px] text-white/40">
          <Lock className="size-3" aria-hidden />
          whopper.app/tasks/{DEMO_TASK.id}
        </div>
        <span className="w-[42px]" aria-hidden />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="min-w-0 border-b border-white/[0.06] p-4 md:border-b-0 md:border-r md:p-5">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/35">
            Task {DEMO_TASK.id}
          </div>
          <p className="mt-2 text-[15px] font-medium leading-snug text-white">{DEMO_TASK.title}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-md bg-[#a78bfa]/15 px-2 py-0.5 text-[11px] font-medium text-[#c4b5fd]">
              {DEMO_TASK.category}
            </span>
            <span className="rounded-md bg-[#34d399]/12 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#6ee7b7]">
              {DEMO_TASK.budget} USDC
            </span>
          </div>

          <ol
            className="mt-5 flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:gap-0.5 md:overflow-visible md:pb-0"
            aria-label="Task lifecycle"
          >
            {LIFECYCLE_STAGES.map((s, i) => {
              const done = i < active;
              const current = i === active;
              const Icon = s.icon;
              return (
                <li key={s.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "relative flex w-full items-center gap-2.5 overflow-hidden rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors",
                      current ? "bg-white/[0.07] text-white" : "text-white/45 hover:bg-white/[0.03] hover:text-white/70",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors",
                        done && "border-[#34d399]/30 bg-[#34d399]/10 text-[#6ee7b7]",
                        current && "border-[#ff6a2b]/40 bg-[#ff6a2b]/15 text-[#ff8a5c]",
                        !done && !current && "border-white/10 bg-white/[0.03]",
                      )}
                    >
                      {done ? <Check className="size-3.5" aria-hidden /> : <Icon className="size-3.5" aria-hidden />}
                    </span>
                    <span className="whitespace-nowrap">{s.label}</span>
                    {current && !reduceMotion && (
                      <motion.span
                        key={`${s.id}-${paused}`}
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-[#ff6a2b] to-[#ffc46b]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0 : 1 }}
                        transition={{ duration: paused ? 0 : STAGE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        <div className="relative min-h-[300px] min-w-0 p-4 sm:p-6" aria-live="polite">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_0%,rgba(255,106,43,0.08),transparent_70%)]"
          />
          <p className="sr-only">Current stage: {stage.label}</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="relative h-full"
            >
              <StagePanel id={stage.id} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const PanelTitle = ({ kicker, title }: { kicker: string; title: string }) => (
  <div className="mb-5">
    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/35">{kicker}</p>
    <p className="mt-1 text-lg font-medium text-white">{title}</p>
  </div>
);

const Row = ({ label, value, mono }: { label: string; value: string; mono?: boolean }) => (
  <div className="flex items-center justify-between gap-4 border-b border-white/[0.05] py-2.5 text-[13px] last:border-0">
    <span className="text-white/45">{label}</span>
    <span className={cn("text-white/85", mono && "font-mono text-[12px]")}>{value}</span>
  </div>
);

const StagePanel = ({ id }: { id: string }) => {
  switch (id) {
    case "post":
      return <PostPanel />;
    case "fund":
      return (
        <div>
          <PanelTitle kicker="Escrow" title="Budget locked on Base" />
          <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
            <div className="relative flex size-14 shrink-0 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#ff6a2b]/20 [animation-duration:2s]" />
              <span className="relative flex size-14 items-center justify-center rounded-full border border-[#ff6a2b]/30 bg-gradient-to-b from-[#ff6a2b]/25 to-[#ff6a2b]/5 text-[#ff8a5c]">
                <Lock className="size-6" aria-hidden />
              </span>
            </div>
            <div>
              <p className="text-2xl font-semibold tabular-nums text-white">
                {DEMO_TASK.budget} <span className="text-base text-white/50">USDC</span>
              </p>
              <p className="text-[13px] text-white/50">Held in escrow until work is approved</p>
            </div>
          </div>
          <div className="mt-4">
            <Row label="Network" value="Base" />
            <Row label="Funding tx" value={DEMO_TASK.txHash} mono />
            <Row label="Status" value="Confirmed" />
          </div>
        </div>
      );
    case "claim":
      return (
        <div>
          <PanelTitle kicker="Matched by Skill DNA" title="A top-rated designer claimed it" />
          <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ffc46b] via-[#ff6a2b] to-[#ff3d6e] text-lg font-semibold text-white">
              M
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white">{DEMO_TASK.worker}</p>
              <p className="text-[13px] text-white/50">Claimed 4 minutes after funding</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#34d399]/12 px-2.5 py-1 text-xs font-medium text-[#6ee7b7]">
              <ShieldCheck className="size-3.5" aria-hidden />
              Trust {DEMO_TASK.workerTrust}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["UI design", "Figma", "Design systems", "Landing pages"].map((tag) => (
              <span key={tag} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-xs text-white/60">
                {tag}
              </span>
            ))}
          </div>
        </div>
      );
    case "submit":
      return (
        <div>
          <PanelTitle kicker="Submission" title="Work delivered ahead of deadline" />
          <div className="space-y-2">
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#a78bfa]/15 text-[#c4b5fd]">
                <FileArchive className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-white">landing-redesign-handoff.fig</p>
                <p className="text-xs text-white/40">12.4 MB · 3 pages · 48 components</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#38bdf8]/12 text-[#7dd3fc]">
                <Link2 className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-white">Interactive prototype</p>
                <p className="text-xs text-white/40">figma.com/proto/…</p>
              </div>
              <ArrowUpRight className="size-4 text-white/30" aria-hidden />
            </div>
          </div>
          <p className="mt-4 text-[13px] text-white/50">
            <span className="text-[#ffc46b]">Delivered 6h early</span> · Sent to AI review automatically
          </p>
        </div>
      );
    case "review":
      return <ReviewPanel />;
    default:
      return (
        <div className="flex h-full flex-col items-center justify-center py-4 text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative flex size-16 items-center justify-center rounded-full bg-[#34d399]/15 text-[#6ee7b7] ring-1 ring-[#34d399]/30"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#34d399]/20 [animation-duration:1.8s]" />
            <Check className="size-7" aria-hidden />
          </motion.div>
          <p className="mt-5 text-4xl font-semibold tabular-nums tracking-tight text-white">
            +{DEMO_TASK.budget} <span className="text-xl text-white/50">USDC</span>
          </p>
          <p className="mt-1.5 text-sm text-white/55">Sent to {DEMO_TASK.worker} · settled in 2.1s</p>
          <p className="mt-4 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-white/45">
            tx {DEMO_TASK.payoutTx}
          </p>
        </div>
      );
  }
};

const PostPanel = () => {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(reduceMotion ? BUILDER_PROMPT.length : 0);
  const done = typed >= BUILDER_PROMPT.length;

  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setTyped((n) => n + 2), 22);
    return () => clearTimeout(id);
  }, [typed, done]);

  return (
    <div>
      <PanelTitle kicker="AI task builder" title="From one sentence to a scoped task" />
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 text-sm leading-relaxed text-white/80">
        {BUILDER_PROMPT.slice(0, typed)}
        {!done && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-[#ff8a5c]" />}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {BUILDER_FIELDS.map((field, i) => (
          <motion.div
            key={field.label}
            initial={{ opacity: 0, y: 8 }}
            animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5"
          >
            <p className="text-[10px] uppercase tracking-[0.12em] text-white/35">{field.label}</p>
            <p className="mt-0.5 text-[13px] font-medium text-white">{field.value}</p>
          </motion.div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 1 : 0 }}
        transition={{ delay: 0.4 }}
        className="mt-3 flex items-center gap-1.5 text-[13px] text-[#ffb58f]"
      >
        <Sparkles className="size-3.5" aria-hidden /> Drafted by AI in 1.8s
      </motion.p>
    </div>
  );
};

const ReviewPanel = () => {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <div>
      <PanelTitle kicker="AI review" title="Scored against your acceptance criteria" />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 80 80" className="size-full -rotate-90">
            <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
            <motion.circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="url(#score-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - DEMO_TASK.score / 100) }}
              transition={{ duration: 1.2, ease: EASE_OUT }}
            />
            <defs>
              <linearGradient id="score-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold tabular-nums text-white">{DEMO_TASK.score}</span>
            <span className="text-[10px] text-white/40">/ 100</span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {DEMO_TASK.criteria.map((c, i) => (
            <div key={c.label}>
              <div className="mb-1.5 flex justify-between text-[13px]">
                <span className="text-white/60">{c.label}</span>
                <span className="tabular-nums text-white/85">{c.value}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#c4b5fd]"
                  initial={{ width: 0 }}
                  animate={{ width: `${c.value}%` }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE_OUT }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[13px] text-white/50">
        <span className="text-[#c4b5fd]">Passed all 4 checks</span> · reviewed in 28s
      </p>
    </div>
  );
};
