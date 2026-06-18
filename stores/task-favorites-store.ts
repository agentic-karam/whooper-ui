import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const STORAGE_KEY = 'whopper:task-favorites'

interface TaskFavoritesState {
  favorites: Record<string, boolean>
  isFavorite: (taskId: string) => boolean
  toggleFavorite: (taskId: string) => void
}

export const useTaskFavoritesStore = create<TaskFavoritesState>()(
  persist(
    (set, get) => ({
      favorites: {},
      isFavorite: (taskId) => Boolean(get().favorites[taskId]),
      toggleFavorite: (taskId) =>
        set((state) => {
          const liked = !state.favorites[taskId]
          const favorites = { ...state.favorites }

          if (liked) {
            favorites[taskId] = true
          } else {
            delete favorites[taskId]
          }

          return { favorites }
        }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
)
