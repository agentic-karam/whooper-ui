'use client'

import { use } from 'react'
import { Heading } from 'frosted-ui'
import { TaskDetailView } from '@/components/tasks/task-detail/task-detail-view'
import { TaskDetailSkeleton } from '@/components/tasks/task-detail/task-detail-skeleton'
import { BackButton } from '@/components/ui/back-button'
import { GlassPanel } from '@/components/ui/glass-panel'
import { useTaskDetailPage } from '@/hooks/use-task-detail-page'

type PageProps = {
  params: Promise<{ id: string }>
}

export default function TaskDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const detail = useTaskDetailPage(id)

  if (detail.isLoading) {
    return <TaskDetailSkeleton />
  }

  if (!detail.task) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <BackButton className="mb-6" />
        <GlassPanel className="max-w-lg p-12 text-center">
          <Heading size="5">Task not found</Heading>
        </GlassPanel>
      </div>
    )
  }

  return <TaskDetailView {...detail} />
}
