'use client'

import { Button, Heading, TextArea, TextField } from 'frosted-ui'
import { GlassPanel } from '@/components/ui/glass-panel'

type TaskSubmitWorkPanelProps = {
  hasSubmissions: boolean
  submissionText: string
  submissionUrl: string
  isSubmitting: boolean
  onSubmissionTextChange: (value: string) => void
  onSubmissionUrlChange: (value: string) => void
  onSubmit: () => void
}

export const TaskSubmitWorkPanel = ({
  hasSubmissions,
  submissionText,
  submissionUrl,
  isSubmitting,
  onSubmissionTextChange,
  onSubmissionUrlChange,
  onSubmit,
}: TaskSubmitWorkPanelProps) => {
  return (
    <GlassPanel className="p-6">
      <Heading size="4" className="mb-4">
        {hasSubmissions ? 'Submit Revision' : 'Submit Work'}
      </Heading>
      <div className="flex flex-col gap-4">
        <TextArea
          placeholder="Describe your submission..."
          value={submissionText}
          onChange={(e) => onSubmissionTextChange(e.target.value)}
          rows={5}
        />
        <TextField.Root>
          <TextField.Input
            placeholder="Submission URL (optional)"
            value={submissionUrl}
            onChange={(e) => onSubmissionUrlChange(e.target.value)}
          />
        </TextField.Root>
        <Button onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting
            ? 'Submitting...'
            : hasSubmissions
              ? 'Submit Revision'
              : 'Submit Work'}
        </Button>
      </div>
    </GlassPanel>
  )
}
