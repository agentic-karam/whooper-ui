import type { Task } from '@/lib/shared'

type ChartPoint = {
  label: string
  value: number
}

type EarningsPoint = {
  label: string
  earnings: number
}

export const buildMonthlyTaskChart = (tasks: Task[]): ChartPoint[] => {
  const monthMap = new Map<string, number>()

  tasks.forEach((task) => {
    const label = new Date(task.created_at).toLocaleString('default', { month: 'short' })
    monthMap.set(label, (monthMap.get(label) ?? 0) + 1)
  })

  if (monthMap.size === 0) {
    return []
  }

  return Array.from(monthMap.entries()).map(([label, value]) => ({ label, value }))
}

export const buildEscrowChart = (tasks: Task[]): ChartPoint[] => {
  const funded = tasks.filter((t) =>
    ['funded', 'accepted', 'submitted', 'reviewed', 'released'].includes(t.status)
  )

  const monthMap = new Map<string, number>()
  funded.forEach((task) => {
    const label = new Date(task.created_at).toLocaleString('default', { month: 'short' })
    monthMap.set(label, (monthMap.get(label) ?? 0) + Number(task.payout_amount))
  })

  if (monthMap.size === 0) {
    return []
  }

  return Array.from(monthMap.entries()).map(([label, value]) => ({ label, value }))
}

export const buildEarningsChart = (tasks: Task[]): EarningsPoint[] => {
  const completed = tasks.filter((t) => t.status === 'released')

  const monthMap = new Map<string, number>()
  completed.forEach((task) => {
    const label = new Date(task.updated_at).toLocaleString('default', { month: 'short' })
    monthMap.set(label, (monthMap.get(label) ?? 0) + Number(task.payout_amount))
  })

  if (monthMap.size === 0) {
    return [{ label: 'Now', earnings: 0 }]
  }

  return Array.from(monthMap.entries()).map(([label, earnings]) => ({ label, earnings }))
}

export const buildMockAiScoresChart = (taskCount: number): ChartPoint[] => {
  if (taskCount === 0) return []
  return [
    { label: 'W1', value: 72 },
    { label: 'W2', value: 81 },
    { label: 'W3', value: 88 },
    { label: 'W4', value: 91 },
  ].slice(0, Math.min(4, taskCount))
}
