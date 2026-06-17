import { create } from 'zustand'

interface WalletState {
  paymentModalOpen: boolean
  fundingTaskId: string | null
  openPaymentModal: (taskId: string) => void
  closePaymentModal: () => void
}

export const useWalletStore = create<WalletState>((set) => ({
  paymentModalOpen: false,
  fundingTaskId: null,
  openPaymentModal: (taskId) =>
    set({ paymentModalOpen: true, fundingTaskId: taskId }),
  closePaymentModal: () =>
    set({ paymentModalOpen: false, fundingTaskId: null }),
}))
