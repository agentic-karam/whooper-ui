"use client";

import Link from "next/link";
import { EmptyState, Heading, Text } from "frosted-ui";
import { Briefcase, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SkillScore, Task } from "@/lib/shared";
import { SkillDNA } from "@/components/profile/skill-dna";
import { TaskCard } from "@/components/tasks/task-card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/utils";

type EarningsPoint = {
  label: string;
  earnings: number;
};

type WorkerDashboardProps = {
  earnings: EarningsPoint[];
  totalEarned?: number;
  acceptedTasks: Task[];
  skills: SkillScore[];
  className?: string;
};

const tooltipStyle = {
  contentStyle: {
    background: "#12121a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    color: "#fff",
  },
};

export const WorkerDashboard = ({
  earnings,
  totalEarned = 0,
  acceptedTasks,
  skills,
  className,
}: WorkerDashboardProps) => {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <GlassPanel padding="md">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <TrendingUp className="size-5 text-emerald-400" aria-hidden />
            </div>
            <div>
              <Text size="1" color="gray" className="uppercase tracking-wider">
                Total Earned
              </Text>
              <AnimatedCounter
                value={totalEarned}
                prefix="$"
                className="mt-1 block text-emerald-400"
              />
            </div>
          </div>
        </GlassPanel>
        <GlassPanel padding="md">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--whop-orange)]/10">
              <Briefcase
                className="size-5 text-[var(--whop-orange)]"
                aria-hidden
              />
            </div>
            <div>
              <Text size="1" color="gray" className="uppercase tracking-wider">
                Active Tasks
              </Text>
              <AnimatedCounter
                value={acceptedTasks.length}
                className="mt-1 block"
              />
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <Heading size="4" className="mb-4 text-white">
          Earnings
        </Heading>
        {earnings.length === 0 ? (
          <Text size="2" color="gray" className="py-8 text-center">
            Complete tasks to start earning
          </Text>
        ) : (
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={earnings}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
                <Tooltip {...tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="earnings"
                  stroke="#34d399"
                  fill="#34d399"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </GlassPanel>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Heading size="4" className="mb-4 text-white">
            Accepted Tasks
          </Heading>
          {acceptedTasks.length === 0 ? (
            <GlassPanel padding="lg">
              <EmptyState.Root>
                <EmptyState.Header>
                  <EmptyState.Media variant="soft" color="cyan">
                    <Briefcase className="size-8 text-white/60" aria-hidden />
                  </EmptyState.Media>
                  <EmptyState.Title>No accepted tasks</EmptyState.Title>
                  <EmptyState.Description>
                    Browse the marketplace to find work
                  </EmptyState.Description>
                </EmptyState.Header>
                <EmptyState.Actions>
                  <Link
                    href="/marketplace"
                    className="inline-flex cursor-pointer rounded-lg bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300 transition-colors hover:bg-cyan-500/30"
                  >
                    Browse Marketplace
                  </Link>
                </EmptyState.Actions>
              </EmptyState.Root>
            </GlassPanel>
          ) : (
            <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 sm:gap-4">
              {acceptedTasks.map((task) => (
                <TaskCard key={task.id} className="h-full" task={task} />
              ))}
            </div>
          )}
        </div>

        <SkillDNA skills={skills} compact />
      </div>
    </div>
  );
};
