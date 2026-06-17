import { create } from 'zustand'
import type { MarketplaceFilters } from '@/lib/shared'

interface MarketplaceState {
  filters: MarketplaceFilters
  watchlist: Set<string>
  optimisticSaves: Set<string>
  setFilters: (filters: Partial<MarketplaceFilters>) => void
  toggleWatchlist: (taskId: string) => void
}

const defaultFilters: MarketplaceFilters = {
  sortBy: 'newest',
  verificationLevel: 'all',
}

export const useMarketplaceStore = create<MarketplaceState>((set) => ({
  filters: defaultFilters,
  watchlist: new Set<string>(),
  optimisticSaves: new Set<string>(),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  toggleWatchlist: (taskId) => {
    set((state) => {
      const watchlist = new Set(state.watchlist)
      const optimisticSaves = new Set(state.optimisticSaves)
      optimisticSaves.add(taskId)

      if (watchlist.has(taskId)) {
        watchlist.delete(taskId)
      } else {
        watchlist.add(taskId)
      }

      return { watchlist, optimisticSaves }
    })

    setTimeout(() => {
      useMarketplaceStore.setState((state) => {
        const optimisticSaves = new Set(state.optimisticSaves)
        optimisticSaves.delete(taskId)
        return { optimisticSaves }
      })
    }, 300)
  },
}))
