const STORAGE_KEY = 'whopper:fund-escrow-prompt-seen'

const readSeenTaskIds = (): Set<string> => {
  if (typeof window === 'undefined') return new Set()

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()

    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return new Set()

    return new Set(parsed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

const writeSeenTaskIds = (ids: Set<string>) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]))
}

export const hasSeenFundEscrowPrompt = (taskId: string): boolean =>
  readSeenTaskIds().has(taskId)

export const markFundEscrowPromptSeen = (taskId: string) => {
  const ids = readSeenTaskIds()
  ids.add(taskId)
  writeSeenTaskIds(ids)
}
