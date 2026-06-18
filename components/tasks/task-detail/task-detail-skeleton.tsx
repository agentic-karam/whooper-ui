"use client";

import { Skeleton } from "frosted-ui";
import { BackButton } from "@/components/ui/back-button";
import { GlassPanel } from "@/components/ui/glass-panel";

const PanelSkeleton = ({
  titleWidth,
  lines = 4,
}: {
  titleWidth: string;
  lines?: number;
}) => (
  <GlassPanel className="p-6" padding="none" initial={false}>
    <Skeleton.Rect className={`mb-4 h-6 ${titleWidth} rounded-md`} />
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton.Rect
          key={i}
          className={`h-4 rounded-md ${i === lines - 1 ? "w-4/5" : "w-full"}`}
        />
      ))}
    </div>
  </GlassPanel>
);

export const TaskDetailSkeleton = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <BackButton className="mb-6" />

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <Skeleton.Rect className="h-6 w-16 rounded-full" />
            <Skeleton.Rect className="h-4 w-28 rounded-md" />
          </div>
          <Skeleton.Rect className="mb-3 h-10 w-full max-w-xl rounded-md" />
          <Skeleton.Rect className="h-4 w-56 rounded-md" />
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <Skeleton.Rect className="h-8 w-36 rounded-md" />
          <Skeleton.Rect className="h-3 w-16 rounded-md" />
        </div>
      </div>

      <GlassPanel className="mb-8 p-6 sm:p-8" padding="none" initial={false}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <Skeleton.Rect className="h-6 w-36 rounded-md" />
            <Skeleton.Rect className="h-4 w-72 max-w-full rounded-md" />
          </div>
          <Skeleton.Rect className="h-4 w-20 rounded-md" />
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-6 md:gap-x-2 md:gap-y-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex min-h-[4.5rem] flex-col items-center gap-2 text-center"
            >
              <Skeleton.Rect className="size-8 shrink-0 rounded-full" />
              <Skeleton.Rect className="h-3 w-14 rounded-md" />
              <Skeleton.Rect className="hidden h-3 w-16 rounded-md md:block" />
            </div>
          ))}
        </div>
      </GlassPanel>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <PanelSkeleton titleWidth="w-32" lines={5} />
          <PanelSkeleton titleWidth="w-44" lines={3} />
        </div>

        <div className="flex flex-col gap-6">
          <GlassPanel className="p-6" padding="none" initial={false}>
            <div className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <Skeleton.Rect className="size-10 shrink-0 rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton.Rect className="h-5 w-32 rounded-md" />
                    <Skeleton.Rect className="h-3 w-40 rounded-md" />
                  </div>
                </div>
                <Skeleton.Rect className="h-6 w-24 shrink-0 rounded-full" />
              </div>
              <div className="rounded-xl border border-white/6 bg-white/[0.03] p-4">
                <Skeleton.Rect className="mb-2 h-3 w-24 rounded-md" />
                <Skeleton.Rect className="h-8 w-32 rounded-md" />
              </div>
              <Skeleton.Rect className="h-9 w-full rounded-xl" />
            </div>
          </GlassPanel>

          <GlassPanel className="p-6" padding="none" initial={false}>
            <Skeleton.Rect className="mb-4 h-6 w-28 rounded-md" />
            <Skeleton.Rect className="mb-4 h-4 w-full rounded-md" />
            <Skeleton.Rect className="mb-2 h-3 w-48 rounded-md" />
            <Skeleton.Rect className="mb-4 h-10 w-full rounded-xl" />
            <Skeleton.Rect className="h-10 w-full rounded-xl" />
          </GlassPanel>
        </div>
      </div>
    </div>
  );
};
