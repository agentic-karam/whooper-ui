"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
  gradient?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
};

const paddingMap = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};

export const GlassPanel = ({
  children,
  className,
  gradient = true,
  padding = "md",
  ...props
}: GlassPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl",
        paddingMap[padding],
        className,
      )}
      {...props}
    >
      {gradient && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-px"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 50%, rgba(250,70,22,0.22) 100%)",
          }}
        >
          <div className="h-full w-full rounded-[inherit] bg-[#0d0d12]/80 backdrop-blur-xl" />
        </div>
      )}
      <div
        className={cn(
          "relative z-10 h-full w-full",
          !gradient &&
            "rounded-[inherit] border border-white/10 bg-white/[0.04] backdrop-blur-xl",
        )}
      >
        {children}
      </div>
    </motion.div>
  );
};
