'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  hasSeenFundEscrowPrompt,
  markFundEscrowPromptSeen,
} from '@/lib/fund-escrow-prompt-storage'

type UseFundEscrowHighlightOptions = {
  taskId: string
  isBusiness: boolean
  canFund: boolean
}

export const useFundEscrowHighlight = ({
  taskId,
  isBusiness,
  canFund,
}: UseFundEscrowHighlightOptions) => {
  const [visible, setVisible] = useState(false)

  const shouldShow = isBusiness && canFund

  useEffect(() => {
    if (!shouldShow) {
      setVisible(false)
      return
    }

    setVisible(!hasSeenFundEscrowPrompt(taskId))
  }, [shouldShow, taskId])

  const dismiss = useCallback(() => {
    markFundEscrowPromptSeen(taskId)
    setVisible(false)
  }, [taskId])

  const acknowledge = useCallback(() => {
    markFundEscrowPromptSeen(taskId)
    setVisible(false)
  }, [taskId])

  const scrollToFundPanel = useCallback(() => {
    document
      .getElementById('fund-escrow-panel')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [])

  return {
    showFundEscrowHighlight: visible,
    dismissFundEscrowHighlight: dismiss,
    acknowledgeFundEscrowHighlight: acknowledge,
    scrollToFundPanel,
  }
}
