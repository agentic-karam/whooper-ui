"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { displaySerif } from "@/lib/landing/fonts";
import { cn } from "@/lib/utils";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li";
};

export const Reveal = ({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) => {
  const reduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </Component>
  );
};

export const Serif = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn(displaySerif.className, "font-normal italic tracking-normal", className)}>
    {children}
  </span>
);

export const EmberText = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "bg-gradient-to-r from-[#ffc46b] via-[#ff6a2b] to-[#ff3d6e] bg-clip-text text-transparent",
      className,
    )}
  >
    {children}
  </span>
);

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-white/70 backdrop-blur-md",
      className,
    )}
  >
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff6a2b] opacity-60" />
      <span className="relative inline-flex size-1.5 rounded-full bg-[#ff6a2b]" />
    </span>
    {children}
  </span>
);

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  id?: string;
};

export const SectionHeading = ({ eyebrow, title, description, className, id }: SectionHeadingProps) => (
  <Reveal className={cn("mx-auto flex max-w-3xl flex-col items-center text-center", className)}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2
      id={id}
      className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/55 sm:text-lg">
        {description}
      </p>
    )}
  </Reveal>
);

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
};

export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  arrow = false,
}: ButtonLinkProps) => (
  <Link
    href={href}
    className={cn(
      "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6a2b]",
      size === "lg" ? "h-12 px-6 text-[15px]" : "h-10 px-4 text-sm",
      variant === "primary"
        ? "bg-gradient-to-b from-[#ff7a3d] to-[#f04412] text-white shadow-[0_0_0_1px_rgba(255,122,61,0.5),0_8px_32px_-8px_rgba(250,70,22,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_0_0_1px_rgba(255,140,90,0.7),0_12px_40px_-8px_rgba(250,70,22,0.9),inset_0_1px_0_rgba(255,255,255,0.3)] hover:brightness-110"
        : "border border-white/10 bg-white/[0.04] text-white/90 backdrop-blur-md hover:border-white/20 hover:bg-white/[0.08]",
      className,
    )}
  >
    {children}
    {arrow && (
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
        aria-hidden
      />
    )}
  </Link>
);

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  glow?: string;
};

export const SpotlightCard = ({
  children,
  className,
  glow = "rgba(255,106,43,0.14)",
}: SpotlightCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.05] to-white/[0.015] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-500 hover:border-white/[0.14]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${glow}, transparent 70%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export const CountUp = ({ value, decimals = 0, prefix = "", suffix = "", className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
};
