'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useRouter } from 'next/navigation'
import { Heading, Text } from 'frosted-ui'
import { ConnectWalletPrompt } from '@/components/auth/sign-in-required'
import { CreateTaskAIForm } from '@/components/tasks/create-task-ai-form'
import { BackButton } from '@/components/ui/back-button'
import { useCreateTask } from '@/hooks/use-tasks'
import type { CreateTaskInput } from '@/lib/shared'

export default function NewTaskPage() {
  const { authenticated, login } = usePrivy()
  const router = useRouter()
  const createTask = useCreateTask()

  const handleCreate = async (data: CreateTaskInput) => {
    const task = await createTask.mutateAsync(data)
    router.push(`/tasks/${task.id}`)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <BackButton className="mb-6" fallbackHref="/dashboard/business" />
      <div className="mb-8">
        <Heading size="8" className="gradient-text mb-2">Create Task</Heading>
        <Text size="4" className="text-white/55">
          AI-assisted task builder with acceptance criteria and payout suggestions
        </Text>
      </div>

      {!authenticated ? (
        <ConnectWalletPrompt onConnect={login} variant="createTask" />
      ) : (
        <CreateTaskAIForm onSubmit={handleCreate} />
      )}
    </div>
  )
}
