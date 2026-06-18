"use client";

import { Skeleton } from "frosted-ui";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { MARKETPLACE_CARD_MIN_HEIGHT } from "@/lib/constants";

const panelProps = { initial: false as const };

const StatRowSkeleton = () => (
  <div className="flex items-center justify-between gap-4 px-5 py-4">
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <Skeleton.Rect className="size-8 shrink-0 rounded-xl" />
      <Skeleton.Rect className="h-4 w-28 rounded-md" />
    </div>
    <Skeleton.Rect className="h-6 w-10 shrink-0 rounded-md" />
  </div>
);

export const BusinessAnalyticsSkeleton = () => (
  <div className="flex w-full min-w-0 flex-col gap-10">
    <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-5">
      <GlassPanel
        {...panelProps}
        padding="lg"
        className="min-h-[168px] w-full min-w-0 lg:col-span-3"
      >
        <div className="flex min-h-[168px] w-full flex-col justify-between gap-6">
          <div className="flex items-center gap-3">
            <Skeleton.Rect className="size-10 shrink-0 rounded-xl" />
            <div className="space-y-2">
              <Skeleton.Rect className="h-3 w-28 rounded-md" />
              <Skeleton.Rect className="h-4 w-48 max-w-full rounded-md" />
            </div>
          </div>
          <div className="w-full space-y-2">
            <Skeleton.Rect className="h-12 w-32 rounded-md sm:h-14" />
            <Skeleton.Rect className="h-4 w-56 max-w-full rounded-md" />
          </div>
        </div>
      </GlassPanel>

      <GlassPanel
        {...panelProps}
        padding="none"
        className="flex min-h-[168px] w-full min-w-0 flex-col justify-center lg:col-span-2"
      >
        <div className="w-full divide-y divide-white/6">
          <StatRowSkeleton />
          <StatRowSkeleton />
          <StatRowSkeleton />
        </div>
      </GlassPanel>
    </div>

    <div className="w-full min-w-0">
      <div className="mb-5 flex min-h-14 flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <Skeleton.Rect className="h-7 w-28 rounded-md" />
          <Skeleton.Rect className="h-4 w-52 max-w-full rounded-md" />
        </div>
      </div>

      <GlassPanel {...panelProps} padding="lg" className="w-full min-w-0">
        <div className="flex flex-col items-center gap-4 py-6">
          <Skeleton.Rect className="size-14 rounded-xl" />
          <Skeleton.Rect className="h-6 w-40 rounded-md" />
          <Skeleton.Rect className="h-4 w-72 max-w-full rounded-md" />
        </div>
      </GlassPanel>
    </div>
  </div>
);

export const BusinessTasksSkeleton = () => (
  <div className="mt-12 w-full min-w-0">
    <div className="mb-5 flex min-h-14 items-end justify-between gap-4 border-b border-white/6 pb-4">
      <Skeleton.Rect className="h-7 w-32 rounded-md" />
    </div>

    <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={`task-skeleton-${i}`}
          className="h-full w-full min-w-0"
          style={{ minHeight: MARKETPLACE_CARD_MIN_HEIGHT }}
        >
          <SkeletonCard className="h-full w-full" />
        </div>
      ))}
    </div>
  </div>
);

export const BusinessDashboardSkeleton = () => (
  <>
    <BusinessAnalyticsSkeleton />
    <BusinessTasksSkeleton />
  </>
);
