'use client'

import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  Card,
  Heading,
  Text,
  TextArea,
  TextField,
} from 'frosted-ui'
import { Plus, Sparkles, Trash2, Wand2 } from 'lucide-react'
import {
  createTaskSchema,
  type CreateTaskInput,
  type AITaskBuilderResponse,
} from '@/lib/shared'
import { GlassPanel } from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

type CreateTaskAIFormProps = {
  onSubmit: (data: CreateTaskInput) => Promise<void>
  className?: string
}

export const CreateTaskAIForm = ({ onSubmit, className }: CreateTaskAIFormProps) => {
  const [roughIdea, setRoughIdea] = useState('')
  const [isImproving, setIsImproving] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      category: '',
      description: '',
      acceptance_criteria: [''],
      payout_amount: 0,
      token_symbol: 'USDC',
      chain: 'base',
      required_skills: [],
      status: 'open',
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'acceptance_criteria' as never,
  })

  const skillsValue = watch('required_skills')

  const handleAIImprove = async () => {
    if (roughIdea.trim().length < 10) {
      setAiError('Describe your task idea in at least 10 characters')
      return
    }

    setIsImproving(true)
    setAiError(null)

    try {
      const res = await fetch('/api/ai/task-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rough_idea: roughIdea }),
      })

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null
        throw new Error(payload?.error ?? 'AI task builder failed')
      }

      const data = (await res.json()) as AITaskBuilderResponse

      setValue('title', data.title)
      setValue('category', data.category)
      setValue('description', data.description)
      setValue('acceptance_criteria', data.acceptance_criteria)
      setValue('required_skills', data.required_skills)
      setValue(
        'payout_amount',
        Math.round((data.suggested_payout_min + data.suggested_payout_max) / 2),
      )
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Could not generate task details. Try again.'
      setAiError(message)
    } finally {
      setIsImproving(false)
    }
  }

  const handleSkillsChange = (value: string) => {
    const skills = value.split(',').map((s) => s.trim()).filter(Boolean)
    setValue('required_skills', skills)
  }

  const handleFormSubmit = handleSubmit(async (data) => {
    const cleaned = {
      ...data,
      acceptance_criteria: data.acceptance_criteria.filter((c) => c.trim()),
    }
    await onSubmit(cleaned)
  })

  return (
    <GlassPanel className={cn('max-w-2xl', className)}>
      <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
        <div>
          <Heading size="5" className="text-white">
            Create Task
          </Heading>
          <Text size="2" color="gray" className="mt-1">
            Describe your idea and let AI refine the details
          </Text>
        </div>

        <Card variant="soft" size="2" className="border border-[var(--whop-orange)]/20 bg-[var(--whop-orange)]/5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[var(--whop-orange)]" aria-hidden />
              <Text size="2" weight="medium" className="text-white">
                AI Task Builder
              </Text>
            </div>
            <TextArea
              placeholder="Describe your task idea… e.g. Need a landing page redesign with mobile-first approach"
              value={roughIdea}
              onChange={(e) => setRoughIdea(e.target.value)}
              rows={3}
              aria-label="Rough task idea"
            />
            {aiError && (
              <Text size="1" color="red">{aiError}</Text>
            )}
            <Button
              type="button"
              variant="solid"
              color="orange"
              size="2"
              onClick={handleAIImprove}
              disabled={isImproving}
              loading={isImproving}
              className="self-start gap-2"
            >
              <Wand2 className="size-4" aria-hidden />
              Improve with AI
            </Button>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="task-title" className="text-sm font-medium text-white/80">
              Title
            </label>
            <TextField.Root>
              <TextField.Input
                id="task-title"
                {...register('title')}
                placeholder="Task title"
                aria-invalid={!!errors.title}
                aria-describedby={errors.title ? 'task-title-error' : undefined}
              />
            </TextField.Root>
            {errors.title && (
              <Text id="task-title-error" size="1" color="red" role="alert">{errors.title.message}</Text>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="task-category" className="text-sm font-medium text-white/80">
              Category
            </label>
            <TextField.Root>
              <TextField.Input
                id="task-category"
                {...register('category')}
                placeholder="e.g. Design, Development, Marketing"
                aria-invalid={!!errors.category}
                aria-describedby={errors.category ? 'task-category-error' : undefined}
              />
            </TextField.Root>
            {errors.category && (
              <Text id="task-category-error" size="1" color="red" role="alert">{errors.category.message}</Text>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="task-description" className="text-sm font-medium text-white/80">
              Description
            </label>
            <TextArea
              id="task-description"
              {...register('description')}
              placeholder="Detailed task description"
              rows={4}
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? 'task-description-error' : undefined}
            />
            {errors.description && (
              <Text id="task-description-error" size="1" color="red" role="alert">{errors.description.message}</Text>
            )}
          </div>

          <fieldset className="flex flex-col gap-2 border-0 p-0">
            <legend className="text-sm font-medium text-white/80">
              Acceptance Criteria
            </legend>
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <label htmlFor={`criterion-${index}`} className="sr-only">
                  Criterion {index + 1}
                </label>
                <TextField.Root className="flex-1">
                  <TextField.Input
                    id={`criterion-${index}`}
                    {...register(`acceptance_criteria.${index}` as const)}
                    placeholder={`Criterion ${index + 1}`}
                    aria-invalid={
                      !!errors.acceptance_criteria?.[index] || !!errors.acceptance_criteria?.message
                    }
                  />
                </TextField.Root>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    color="gray"
                    size="2"
                    onClick={() => remove(index)}
                    aria-label={`Remove criterion ${index + 1}`}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="soft"
              color="gray"
              size="2"
              onClick={() => append('')}
              className="self-start gap-2"
            >
              <Plus className="size-4" aria-hidden />
              Add Criterion
            </Button>
            {errors.acceptance_criteria?.message && (
              <Text size="1" color="red" role="alert">
                {errors.acceptance_criteria.message}
              </Text>
            )}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-payout" className="text-sm font-medium text-white/80">
                Payout (USDC)
              </label>
              <TextField.Root>
                <TextField.Input
                  id="task-payout"
                  type="number"
                  step="0.01"
                  {...register('payout_amount', { valueAsNumber: true })}
                  aria-invalid={!!errors.payout_amount}
                  aria-describedby={errors.payout_amount ? 'task-payout-error' : undefined}
                />
              </TextField.Root>
              {errors.payout_amount && (
                <Text id="task-payout-error" size="1" color="red" role="alert">{errors.payout_amount.message}</Text>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="task-skills" className="text-sm font-medium text-white/80">
                Skills (comma-separated)
              </label>
              <TextField.Root>
                <TextField.Input
                  id="task-skills"
                  defaultValue={skillsValue?.join(', ') ?? ''}
                  onChange={(e) => handleSkillsChange(e.target.value)}
                  placeholder="React, TypeScript, Figma"
                />
              </TextField.Root>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          variant="solid"
          color="blue"
          size="3"
          disabled={isSubmitting}
          loading={isSubmitting}
          className="self-start"
        >
          {isSubmitting ? 'Posting…' : 'Post Task'}
        </Button>
      </form>
    </GlassPanel>
  )
}
