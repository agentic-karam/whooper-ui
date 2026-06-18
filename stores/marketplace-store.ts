import { create } from 'zustand'
import type { MarketplaceFilters } from '@/lib/shared'

interface MarketplaceState {
  filters: MarketplaceFilters
  setFilters: (filters: Partial<MarketplaceFilters>) => void
  resetFilters: () => void
}

const defaultFilters: MarketplaceFilters = {
  sortBy: 'newest',
  verificationLevel: 'all',
}

export const useMarketplaceStore = create<MarketplaceState>((set) => ({
  filters: defaultFilters,
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  resetFilters: () => set({ filters: defaultFilters }),
}))
