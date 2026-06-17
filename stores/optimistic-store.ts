import { create } from 'zustand'

export type PendingActionType =
  | 'accept'
  | 'submit'
  | 'fund'
  | 'release'
  | 'dispute'

const buildKey = (taskId: string, action: PendingActionType) =>
  `${action}:${taskId}`

interface OptimisticState {
  pendingActions: Map<string, PendingActionType>
  addPending: (taskId: string, action: PendingActionType) => void
  removePending: (taskId: string, action: PendingActionType) => void
  isPending: (taskId: string, action?: PendingActionType) => boolean
}

export const useOptimisticStore = create<OptimisticState>((set, get) => ({
  pendingActions: new Map<string, PendingActionType>(),
  addPending: (taskId, action) =>
    set((state) => {
      const pendingActions = new Map(state.pendingActions)
      pendingActions.set(buildKey(taskId, action), action)
      return { pendingActions }
    }),
  removePending: (taskId, action) =>
    set((state) => {
      const pendingActions = new Map(state.pendingActions)
      pendingActions.delete(buildKey(taskId, action))
      return { pendingActions }
    }),
  isPending: (taskId, action) => {
    const { pendingActions } = get()
    if (action) {
      return pendingActions.has(buildKey(taskId, action))
    }
    return Array.from(pendingActions.keys()).some((key) =>
      key.endsWith(`:${taskId}`)
    )
  },
}))
