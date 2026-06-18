'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePrivy } from '@privy-io/react-auth'
import Link from 'next/link'
import { EmptyState, Heading, Text, Button } from 'frosted-ui'
import { SignInRequired } from '@/components/auth/sign-in-required'
import { ClipboardList, Plus, Building2 } from 'lucide-react'
import { BusinessAnalytics } from '@/components/dashboard/business-analytics'
import { BusinessDashboardSkeleton } from '@/components/dashboard/business-dashboard-skeleton'
import { TaskCard } from '@/components/tasks/task-card'
import { GlassPanel } from '@/components/ui/glass-panel'
import { useProfileStore } from '@/stores/profile-store'
import { useTasks } from '@/hooks/use-tasks'
import {
  buildEscrowChart,
  buildMockAiScoresChart,
  buildMonthlyTaskChart,
} from '@/lib/analytics-helpers'

export default function BusinessDashboardPage() {
  const router = useRouter()
  const { authenticated, login } = usePrivy()
  const { activeProfile, isLoading: profileLoading } = useProfileStore()
  const { data: allTasks = [], isLoading: tasksLoading } = useTasks({})

  const isInitialLoading =
    profileLoading || (tasksLoading && allTasks.length === 0)

  const myTasks = allTasks.filter((t) => t.business_id === activeProfile?.id)
  const escrowed = myTasks.filter((t) => ['funded', 'accepted', 'submitted', 'reviewed'].includes(t.status))
  const pendingReview = myTasks.filter((t) => t.status === 'submitted' || t.status === 'reviewed')
  const totalEscrow = escrowed.reduce((s, t) => s + Number(t.payout_amount), 0)

  useEffect(() => {
    if (activeProfile && activeProfile.role !== 'business') {
      router.push('/dashboard/worker')
    }
  }, [activeProfile, router])

  if (!authenticated) {
    return <SignInRequired onConnect={login} variant="business" />
  }

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.04] px-3 py-1.5">
            <Building2 className="size-3.5 text-[var(--whop-orange)]" aria-hidden />
            <Text size="1" className="uppercase tracking-widest text-[var(--text-muted)]">
              Business
            </Text>
          </div>
          <Heading size="8" className="gradient-text mb-2 tracking-tight">
            Dashboard
          </Heading>
          <Text size="4" className="max-w-xl text-[var(--text-secondary)]">
            {isInitialLoading
              ? 'Loading your dashboard...'
              : myTasks.length === 0
                ? 'Post your first task to get started'
                : 'Manage tasks, escrow, and AI-reviewed submissions'}
          </Text>
        </div>
        <Link href="/tasks/new">
          <Button
            size="3"
            className="cursor-pointer bg-[var(--whop-orange)] text-white shadow-[0_0_24px_rgba(250,70,22,0.25)] hover:bg-[var(--whop-orange-hover)]"
          >
            <Plus className="mr-2 size-4" aria-hidden />
            Post Task
          </Button>
        </Link>
      </div>

      {isInitialLoading ? (
        <BusinessDashboardSkeleton />
      ) : (
        <>
          <BusinessAnalytics
            postedTasks={buildMonthlyTaskChart(myTasks)}
            escrowVolume={buildEscrowChart(myTasks)}
            aiScores={buildMockAiScoresChart(pendingReview.length)}
            totalPosted={myTasks.length}
            totalEscrow={totalEscrow}
            activeEscrowTasks={escrowed.length}
            pendingReview={pendingReview.length}
            totalSpent={Number(activeProfile?.total_spent ?? 0)}
            avgAiScore={pendingReview.length > 0 ? 88 : 0}
          />

          <div className="mt-12 w-full min-w-0">
            <div className="mb-5 flex min-h-14 items-end justify-between gap-4 border-b border-white/6 pb-4">
              <div>
                <Heading size="5" className="text-white">Your tasks</Heading>
                {myTasks.length > 0 && (
                  <Text size="2" className="mt-1 text-[var(--text-muted)]">
                    {myTasks.length} task{myTasks.length === 1 ? '' : 's'} total
                  </Text>
                )}
              </div>
            </div>

            {myTasks.length === 0 ? (
              <GlassPanel initial={false} padding="lg" className="w-full min-w-0">
                <EmptyState.Root>
                  <EmptyState.Header>
                    <EmptyState.Media variant="soft" color="orange">
                      <ClipboardList className="size-8 text-white/60" aria-hidden />
                    </EmptyState.Media>
                    <EmptyState.Title>No tasks yet</EmptyState.Title>
                    <EmptyState.Description>
                      Create your first task with AI assistance and start building your pipeline
                    </EmptyState.Description>
                  </EmptyState.Header>
                  <EmptyState.Actions>
                    <Link href="/tasks/new">
                      <Button className="cursor-pointer bg-[var(--whop-orange)] text-white hover:bg-[var(--whop-orange-hover)]">
                        Post your first task
                      </Button>
                    </Link>
                  </EmptyState.Actions>
                </EmptyState.Root>
              </GlassPanel>
            ) : (
              <div className="grid w-full min-w-0 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {myTasks.map((task) => (
                  <TaskCard key={task.id} className="h-full" task={task} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
