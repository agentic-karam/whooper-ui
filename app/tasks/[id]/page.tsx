'use client'

import { use } from 'react'
import { Heading } from 'frosted-ui'
import { AppShell } from '@/components/layout/app-shell'
import { TaskDetailView } from '@/components/tasks/task-detail/task-detail-view'
import { GlassPanel } from '@/components/ui/glass-panel'
import { SkeletonCard } from '@/components/ui/skeleton-card'
import { useTaskDetailPage } from '@/hooks/use-task-detail-page'

type PageProps = {
  params: Promise<{ id: string }>
}

export default function TaskDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const detail = useTaskDetailPage(id)

  if (detail.isLoading) {
    return (
      <AppShell>
        <div className="mx-auto max-w-5xl px-4 py-10">
          <SkeletonCard />
        </div>
      </AppShell>
    )
  }

  if (!detail.task) {
    return (
      <AppShell>
        <GlassPanel className="mx-auto max-w-lg p-12 text-center">
          <Heading size="5">Task not found</Heading>
        </GlassPanel>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <TaskDetailView {...detail} />
    </AppShell>
  )
}
