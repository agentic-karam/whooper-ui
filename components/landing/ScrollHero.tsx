"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GlassCard } from "@/components/landing/glass-card";
import { CtaButtons } from "@/components/landing/cta-buttons";
import { SectionLabel } from "@/components/landing/section-label";
import { HERO_COPY_STAGES, HERO_STATS } from "@/lib/landing/frame-config";
import { LandingGlassPanel } from "@/components/landing/landing-glass-panel";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const HERO_VIDEO_SRC = "/hero.mp4";

export const ScrollHero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    let rafId = 0;

    const tick = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollable = rect.height - viewportHeight;

      let progress = 0;
      if (scrollable > 0) {
        progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      }
      progressRef.current = progress;

      if (
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const targetTime = progress * video.duration;
        if (Math.abs(video.currentTime - targetTime) > 0.04) {
          video.currentTime = targetTime;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [videoReady]);

  return (
    <section
      ref={containerRef}
      aria-label={`${APP_NAME} hero`}
      className="relative"
      style={{ height: "350vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          className="absolute inset-0 size-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden
          onLoadedData={() => setVideoReady(true)}
        />

        <div aria-hidden className="absolute inset-0 bg-[#06060a]/50" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#06060a]/92 via-[#06060a]/55 to-[#06060a]/25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#06060a]/80 via-transparent to-[#06060a]/30"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(250,70,22,0.12),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 py-12 sm:px-10 lg:px-12">
          <div className="w-full max-w-2xl">
            <LandingGlassPanel className="flex flex-col gap-8 p-6 sm:p-8 lg:gap-10 lg:p-10">
              <HeroCopy progressRef={progressRef} />

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {HERO_STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.07, duration: 0.5 }}
                  >
                    <GlassCard
                      padding="sm"
                      className="border-white/10 bg-white/[0.04]"
                    >
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] sm:text-[11px]">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-base font-semibold tabular-nums tracking-tight text-[var(--whop-orange)] sm:text-lg">
                        {stat.value}
                      </p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              <CtaButtons className="pt-3" />
            </LandingGlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};

type HeroCopyProps = {
  progressRef: React.RefObject<number>;
};

const HeroCopy = ({ progressRef }: HeroCopyProps) => {
  const [, setTick] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let last = -1;

    const loop = () => {
      const p = Math.floor(progressRef.current * 1000);
      if (p !== last) {
        last = p;
        setTick(p);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [progressRef]);

  const progress = progressRef.current;
  const stage =
    HERO_COPY_STAGES.find((s) => progress >= s.start && progress < s.end) ??
    HERO_COPY_STAGES[0];
  const isIntro = "pillars" in stage;

  return (
    <div className="flex flex-col gap-6 pt-2 pb-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.headline}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-5 text-left"
        >
          {"label" in stage && stage.label && (
            <SectionLabel>{stage.label}</SectionLabel>
          )}

          <h1
            className={cn(
              "max-w-xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]",
              isIntro
                ? "text-[2rem] leading-[1.06] sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]"
                : "text-2xl leading-[1.12] sm:text-3xl lg:text-4xl",
            )}
          >
            {stage.headline}
          </h1>

          {"pillars" in stage && stage.pillars && (
            <ul
              className="flex w-full max-w-md flex-col gap-2.5"
              aria-label="How Whopper works"
            >
              {stage.pillars.map((line, i) => (
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-md"
                >
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-[var(--whop-orange)] shadow-[0_0_10px_rgba(250,70,22,0.65)]"
                    aria-hidden
                  />
                  <span className="text-sm leading-snug text-[var(--text-secondary)] sm:text-[15px]">
                    {line}
                  </span>
                </motion.li>
              ))}
            </ul>
          )}

          {"hint" in stage && stage.hint && (
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {stage.hint}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      <ScrollChapterDots progress={progress} />
    </div>
  );
};

const ScrollChapterDots = ({ progress }: { progress: number }) => (
  <div className="flex items-center gap-2" aria-hidden>
    {HERO_COPY_STAGES.map((chapter) => {
      const active = progress >= chapter.start && progress < chapter.end;
      const passed = progress >= chapter.end;

      return (
        <span
          key={chapter.headline}
          className={cn(
            "h-1 rounded-full transition-all duration-300",
            active
              ? "w-8 bg-[var(--whop-orange)]"
              : passed
                ? "w-3 bg-[var(--whop-orange)]/40"
                : "w-3 bg-white/10",
          )}
        />
      );
    })}
  </div>
);
