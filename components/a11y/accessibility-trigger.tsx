"use client";

import { useEffect } from "react";
import { Accessibility } from "lucide-react";
import { useAccessibilityToolkit } from "@/components/a11y/accessibility-context";
import { cn } from "@/lib/utils";

type AccessibilityTriggerProps = {
  className?: string;
  variant?: "floating" | "inline";
};

export const AccessibilityTrigger = ({
  className,
  variant = "floating",
}: AccessibilityTriggerProps) => {
  const { openToolkit, toggleToolkit } = useAccessibilityToolkit();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        toggleToolkit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleToolkit]);

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={openToolkit}
        className={cn(
          "cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white",
          "inline-flex",
          className,
        )}
        aria-label="Open accessibility toolkit"
        aria-keyshortcuts="Alt+A"
      >
        <Accessibility className="size-4" aria-hidden />
        <span className="hidden sm:inline">Accessibility</span>
        <kbd className="hidden rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white/40 lg:inline">
          Alt+A
        </kbd>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openToolkit}
      className={cn(
        "fixed bottom-6 left-6 z-[90] flex size-12 cursor-pointer items-center justify-center rounded-full",
        "border border-[var(--whop-orange)]/30 bg-[var(--bg-light)] text-[var(--whop-orange)] shadow-lg",
        "transition-transform hover:scale-105 hover:bg-[var(--whop-orange)]/10",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--whop-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
        className,
      )}
      aria-label="Open accessibility toolkit"
      aria-keyshortcuts="Alt+A"
      title="Accessibility Toolkit (Alt+A)"
    >
      <Accessibility className="size-5" aria-hidden />
    </button>
  );
};
