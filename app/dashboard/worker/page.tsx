'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePrivy } from '@privy-io/react-auth'
import Link from 'next/link'
import { Heading, Text, Button } from 'frosted-ui'
import { SignInRequired } from '@/components/auth/sign-in-required'
import { Search } from 'lucide-react'
import { AppShell } from '@/components/layout/app-shell'
import { WorkerDashboard } from '@/components/dashboard/worker-dashboard'
import { GlassPanel } from '@/components/ui/glass-panel'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { TrustScoreBadge } from '@/components/profile/trust-score-badge'
import { useProfileStore } from '@/stores/profile-store'
import { useTasks } from '@/hooks/use-tasks'
import { useSkillScores } from '@/hooks/use-profiles'
import { buildEarningsChart } from '@/lib/analytics-helpers'

export default function WorkerDashboardPage() {
  const router = useRouter()
  const { authenticated, login } = usePrivy()
  const { activeProfile } = useProfileStore()
  const { data: allTasks = [] } = useTasks({})
  const { data: skills = [] } = useSkillScores(activeProfile?.id)

  const acceptedTasks = allTasks.filter((t) => t.assigned_worker_id === activeProfile?.id)
  const activeTasks = acceptedTasks.filter((t) => !['released', 'cancelled'].includes(t.status))
  const completedTasks = acceptedTasks.filter((t) => t.status === 'released')
  const availableEarnings = activeTasks
    .filter((t) => ['reviewed', 'submitted'].includes(t.status))
    .reduce((s, t) => s + Number(t.payout_amount), 0)

  useEffect(() => {
    if (activeProfile && activeProfile.role !== 'worker') {
      router.push('/dashboard/business')
    }
  }, [activeProfile, router])

  if (!authenticated) {
    return (
      <AppShell>
        <SignInRequired onConnect={login} variant="worker" />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Heading size="8" className="gradient-text mb-2">Worker Dashboard</Heading>
            <Text size="4" className="text-white/55">
              {acceptedTasks.length === 0
                ? 'Find your first paid task on the marketplace'
                : `Welcome back, ${activeProfile?.display_name ?? 'Worker'}`}
            </Text>
          </div>
          <div className="flex items-center gap-3">
            {activeProfile && <TrustScoreBadge score={Number(activeProfile.trust_score)} />}
            <Link href="/marketplace">
              <Button variant="soft">
                <Search className="mr-2 size-4" aria-hidden />
                Find Tasks
              </Button>
            </Link>
          </div>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GlassPanel className="p-6">
            <AnimatedCounter value={activeTasks.length} className="text-3xl font-bold" />
            <Text size="2" className="text-white/50">Active Tasks</Text>
          </GlassPanel>
          <GlassPanel className="p-6">
            <AnimatedCounter value={availableEarnings} prefix="$" className="text-3xl font-bold text-emerald-400" />
            <Text size="2" className="text-white/50">Available Earnings</Text>
          </GlassPanel>
          <GlassPanel className="p-6">
            <AnimatedCounter value={completedTasks.length} className="text-3xl font-bold text-cyan-400" />
            <Text size="2" className="text-white/50">Completed</Text>
          </GlassPanel>
          <GlassPanel className="p-6">
            <AnimatedCounter
              value={Number(activeProfile?.total_earned ?? 0)}
              prefix="$"
              className="text-3xl font-bold"
            />
            <Text size="2" className="text-white/50">Total Earned</Text>
          </GlassPanel>
        </div>

        <WorkerDashboard
          earnings={buildEarningsChart(acceptedTasks)}
          totalEarned={Number(activeProfile?.total_earned ?? 0)}
          acceptedTasks={acceptedTasks}
          skills={skills}
        />
      </div>
    </AppShell>
  )
}
