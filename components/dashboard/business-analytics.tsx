"use client";

import { EmptyState, Heading, Text } from "frosted-ui";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  ClipboardList,
  DollarSign,
  Sparkles,
  Wallet,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/utils";

type ChartPoint = {
  label: string;
  value: number;
};

type BusinessAnalyticsProps = {
  postedTasks: ChartPoint[];
  escrowVolume: ChartPoint[];
  aiScores: ChartPoint[];
  totalPosted?: number;
  totalEscrow?: number;
  activeEscrowTasks?: number;
  pendingReview?: number;
  totalSpent?: number;
  avgAiScore?: number;
  className?: string;
};

const chartTooltipStyle = {
  contentStyle: {
    background: "#111111",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#eeeeee",
    fontSize: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  },
  cursor: { fill: "rgba(255,255,255,0.04)" },
};

const axisTick = { fill: "rgba(255,255,255,0.4)", fontSize: 11 };

const hasChartValues = (points: ChartPoint[]) =>
  points.some((point) => point.value > 0);

type StatRowProps = {
  label: string;
  value: number;
  prefix?: string;
  icon: React.ReactNode;
};

const StatRow = ({ label, value, prefix, icon }: StatRowProps) => (
  <div className="flex items-center justify-between gap-4 px-5 py-4">
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/[0.03] text-[var(--whop-orange)]">
        {icon}
      </span>
      <Text size="2" className="text-[var(--text-secondary)]">
        {label}
      </Text>
    </div>
    <AnimatedCounter
      value={value}
      prefix={prefix}
      className="inline-block min-w-[2.5rem] shrink-0 text-lg font-semibold tracking-tight text-white"
    />
  </div>
);

export const BusinessAnalytics = ({
  postedTasks,
  escrowVolume,
  aiScores,
  totalPosted = 0,
  totalEscrow = 0,
  activeEscrowTasks = 0,
  pendingReview = 0,
  totalSpent = 0,
  avgAiScore = 0,
  className,
}: BusinessAnalyticsProps) => {
  const showCharts =
    hasChartValues(postedTasks) ||
    hasChartValues(escrowVolume) ||
    aiScores.length > 0;

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-10", className)}>
      <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-5">
        <GlassPanel
          initial={false}
          padding="lg"
          className="w-full min-w-0 lg:col-span-3"
        >
          <div className="flex min-h-[168px] flex-col justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl border border-[var(--whop-orange)]/20 bg-[var(--whop-orange)]/10">
                <Wallet
                  className="size-[18px] text-[var(--whop-orange)]"
                  aria-hidden
                />
              </span>
              <div className="space-y-1 flex flex-col gap-1">
                <Text
                  size="1"
                  className="uppercase tracking-widest text-[var(--text-muted)]"
                >
                  Escrow balance
                </Text>

                <Text size="2" className="text-[var(--text-secondary)]">
                  Funds locked for active work
                </Text>
              </div>
            </div>

            <div>
              <AnimatedCounter
                value={totalEscrow}
                prefix="$"
                className="inline-block min-w-[4.5rem] text-5xl font-bold tracking-tight text-white sm:min-w-[5.5rem] sm:text-6xl"
              />
              <Text size="2" className="mt-2 text-[var(--text-muted)]">
                {activeEscrowTasks === 0
                  ? "No tasks currently in escrow"
                  : `${activeEscrowTasks} task${activeEscrowTasks === 1 ? "" : "s"} with payment protected`}
              </Text>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel
          initial={false}
          padding="none"
          className="flex h-full min-h-[168px] w-full min-w-0 flex-col justify-center lg:col-span-2"
        >
          <div className="w-full divide-y divide-white/6">
            <StatRow
              label="Posted tasks"
              value={totalPosted}
              icon={<ClipboardList className="size-4" aria-hidden />}
            />
            <StatRow
              label="Pending review"
              value={pendingReview}
              icon={<Sparkles className="size-4" aria-hidden />}
            />
            <StatRow
              label="Total spent"
              value={totalSpent}
              prefix="$"
              icon={<DollarSign className="size-4" aria-hidden />}
            />
          </div>
        </GlassPanel>
      </div>

      <div className="w-full min-w-0">
        <div className="mb-5 flex min-h-14 flex-wrap items-end justify-between gap-4">
          <div>
            <Heading size="5" className="text-white">
              Analytics
            </Heading>
            <Text size="2" className="mt-1 text-[var(--text-muted)]">
              Task volume, escrow flow, and AI review trends
            </Text>
          </div>
          {showCharts && avgAiScore > 0 && (
            <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5 text-right">
              <Text
                size="1"
                className="uppercase tracking-wider text-[var(--text-muted)]"
              >
                Avg AI score
              </Text>
              <Text
                size="4"
                weight="bold"
                className="text-[var(--whop-orange)]"
              >
                {avgAiScore}%
              </Text>
            </div>
          )}
        </div>

        {!showCharts ? (
          <GlassPanel initial={false} padding="lg" className="w-full min-w-0">
            <EmptyState.Root>
              <EmptyState.Header>
                <EmptyState.Media variant="soft" color="orange">
                  <BarChart3
                    className="size-8 text-[var(--whop-orange)]"
                    aria-hidden
                  />
                </EmptyState.Media>
                <EmptyState.Title>No analytics yet</EmptyState.Title>
                <EmptyState.Description>
                  Post and fund your first task to unlock charts and performance
                  insights
                </EmptyState.Description>
              </EmptyState.Header>
            </EmptyState.Root>
          </GlassPanel>
        ) : (
          <div className="grid w-full min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
            {hasChartValues(postedTasks) && (
              <GlassPanel
                initial={false}
                padding="md"
                className="w-full min-w-0"
              >
                <Heading size="3" className="mb-1 text-white">
                  Posted tasks
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Monthly task volume
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={postedTasks} barSize={28}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={32}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Bar
                        dataKey="value"
                        fill="var(--whop-orange)"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}

            {hasChartValues(escrowVolume) && (
              <GlassPanel
                initial={false}
                padding="md"
                className="w-full min-w-0"
              >
                <Heading size="3" className="mb-1 text-white">
                  Escrow volume
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Funds held over time
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={escrowVolume}>
                      <defs>
                        <linearGradient
                          id="escrowGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FA4616"
                            stopOpacity={0.28}
                          />
                          <stop
                            offset="100%"
                            stopColor="#FA4616"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={40}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="var(--whop-orange)"
                        strokeWidth={2}
                        fill="url(#escrowGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}

            {aiScores.length > 0 && (
              <GlassPanel
                initial={false}
                padding="md"
                className="w-full min-w-0 lg:col-span-2"
              >
                <Heading size="3" className="mb-1 text-white">
                  AI review scores
                </Heading>
                <Text size="1" className="mb-5 text-[var(--text-muted)]">
                  Submission quality over recent weeks
                </Text>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={aiScores}>
                      <defs>
                        <linearGradient
                          id="aiScoreGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FA4616"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="100%"
                            stopColor="#FA4616"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="label"
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={axisTick}
                        axisLine={false}
                        tickLine={false}
                        width={32}
                      />
                      <Tooltip {...chartTooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="var(--whop-orange)"
                        strokeWidth={2}
                        fill="url(#aiScoreGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassPanel>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
