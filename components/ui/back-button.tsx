"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type BackButtonProps = {
  label?: string;
  fallbackHref?: string;
  className?: string;
};

export const BackButton = ({
  label = "Back",
  fallbackHref = "/marketplace",
  className,
}: BackButtonProps) => {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }

    if (fallbackHref) {
      router.push(fallbackHref);
      return;
    }

    router.back();
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 text-sm font-medium text-white/55 transition-colors hover:border-white/8 hover:bg-white/[0.04] hover:text-white/85",
        className,
      )}
    >
      <ArrowLeft className="size-4 shrink-0" aria-hidden />
      {label}
    </button>
  );
};
