'use client'

import { Heading, Text } from 'frosted-ui'
import { GlassPanel } from '@/components/ui/glass-panel'

type TaskDescriptionPanelProps = {
  description: string
}

export const TaskDescriptionPanel = ({
  description,
}: TaskDescriptionPanelProps) => {
  return (
    <GlassPanel className="p-6" padding="none">
      <Heading size="4" className="mb-3 pb-3 text-white">
        Description
      </Heading>
      <Text
        size="3"
        className="mt-3 whitespace-pre-wrap text-[var(--text-secondary)]"
      >
        {description}
      </Text>
    </GlassPanel>
  )
}
