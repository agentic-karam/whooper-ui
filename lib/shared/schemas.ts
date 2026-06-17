import { z } from 'zod'
import { FIELD_LIMITS, countWords } from './field-limits'

export const userRoleSchema = z.enum(['business', 'worker'])

export const taskStatusSchema = z.enum([
  'draft',
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
  'disputed',
  'cancelled',
])

export const checklistItemSchema = z.object({
  criterion: z.string(),
  met: z.boolean(),
  evidence: z.string(),
})

export const aiReviewResponseSchema = z.object({
  quality_score: z.number().min(0).max(100),
  fraud_score: z.number().min(0).max(100),
  requirements_met: z.boolean(),
  checklist: z.array(checklistItemSchema),
  summary: z.string(),
  business_recommendation: z.enum([
    'approve',
    'request_revision',
    'reject',
    'dispute',
  ]),
  suggested_revision_request: z.string(),
  plagiarism_or_low_effort_signals: z.array(z.string()).optional(),
})

export const aiTaskBuilderResponseSchema = z.object({
  title: z.string(),
  category: z.string(),
  description: z.string(),
  acceptance_criteria: z.array(z.string()),
  suggested_payout_min: z.number(),
  suggested_payout_max: z.number(),
  required_skills: z.array(z.string()),
  difficulty_estimate: z.enum(['easy', 'medium', 'hard']),
})

export const syncProfileSchema = z.object({
  role: userRoleSchema.optional(),
  display_name: z.string().min(1).max(100).optional(),
  avatar_url: z.string().url().optional().nullable(),
  bio: z.string().max(500).optional().nullable(),
})

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(FIELD_LIMITS.task.title.min, `Title must be at least ${FIELD_LIMITS.task.title.min} characters`)
    .max(FIELD_LIMITS.task.title.max, `Title must be ${FIELD_LIMITS.task.title.max} characters or fewer`),
  category: z
    .string()
    .min(FIELD_LIMITS.task.category.min, 'Category is required')
    .max(FIELD_LIMITS.task.category.max, `Category must be ${FIELD_LIMITS.task.category.max} characters or fewer`),
  description: z
    .string()
    .min(FIELD_LIMITS.task.description.min, `Description must be at least ${FIELD_LIMITS.task.description.min} characters`)
    .max(FIELD_LIMITS.task.description.max, `Description must be ${FIELD_LIMITS.task.description.max} characters or fewer`),
  acceptance_criteria: z
    .array(
      z
        .string()
        .min(FIELD_LIMITS.task.criterion.min, 'Criterion cannot be empty')
        .max(FIELD_LIMITS.task.criterion.max, `Each criterion must be ${FIELD_LIMITS.task.criterion.max} characters or fewer`)
    )
    .min(1, 'Add at least one acceptance criterion')
    .max(FIELD_LIMITS.task.maxCriteria, `Maximum ${FIELD_LIMITS.task.maxCriteria} criteria allowed`),
  payout_amount: z
    .number()
    .min(FIELD_LIMITS.task.payout.min, `Payout must be at least ${FIELD_LIMITS.task.payout.min}`)
    .max(FIELD_LIMITS.task.payout.max, `Payout cannot exceed ${FIELD_LIMITS.task.payout.max.toLocaleString()}`),
  token_symbol: z.string().default('USDC'),
  chain: z.string().default('base'),
  deadline: z.string().datetime().optional().nullable(),
  required_skills: z
    .array(
      z
        .string()
        .min(1)
        .max(FIELD_LIMITS.task.skill.max, `Each skill must be ${FIELD_LIMITS.task.skill.max} characters or fewer`)
    )
    .max(FIELD_LIMITS.task.maxSkills, `Maximum ${FIELD_LIMITS.task.maxSkills} skills allowed`)
    .default([]),
  status: z.enum(['draft', 'open']).default('open'),
})

export const fundTaskSchema = z.object({
  escrow_tx_hash: z
    .string()
    .regex(/^0x[a-fA-F0-9]{64}$/, 'Invalid transaction hash'),
})

export const submitTaskSchema = z
  .object({
    submission_text: z
      .string()
      .min(
        FIELD_LIMITS.submission.minChars,
        `Submission must be at least ${FIELD_LIMITS.submission.minChars} characters`
      )
      .refine(
        (value) => countWords(value) <= FIELD_LIMITS.submission.maxWords,
        `Submission must be ${FIELD_LIMITS.submission.maxWords.toLocaleString()} words or fewer`
      )
      .optional(),
    submission_url: z
      .string()
      .url('Enter a valid URL')
      .max(
        FIELD_LIMITS.submission.maxUrlLength,
        `URL must be ${FIELD_LIMITS.submission.maxUrlLength} characters or fewer`
      )
      .optional(),
    attachments: z.array(z.record(z.unknown())).default([]),
  })
  .refine(
    (data) => Boolean(data.submission_text?.trim() || data.submission_url?.trim()),
    'Either submission text or URL is required'
  )

export const disputeSchema = z.object({
  reason: z.string().min(10).max(2000),
})

export const releasePaymentSchema = z.object({
  submission_id: z.string().uuid().optional(),
})

export const taskBuilderRequestSchema = z.object({
  rough_idea: z
    .string()
    .min(FIELD_LIMITS.task.roughIdea.min)
    .max(FIELD_LIMITS.task.roughIdea.max),
  category_hint: z.string().max(FIELD_LIMITS.task.category.max).optional(),
  budget_hint: z.number().positive().max(FIELD_LIMITS.task.payout.max).optional(),
})

export const requestAIReviewSchema = z.object({
  submission_id: z.string().uuid(),
})

export const reviewSubmissionRequestSchema = z.object({
  task_id: z.string().uuid(),
  submission_id: z.string().uuid(),
})

export const generateTaskRequestSchema = z.object({
  rough_idea: z.string().min(10),
  category_hint: z.string().optional(),
  budget_hint: z.number().positive().optional(),
})

export const scoreWorkerSkillsRequestSchema = z.object({
  profile_id: z.string().uuid(),
  task_id: z.string().uuid(),
  category: z.string(),
  quality_score: z.number().min(0).max(100),
})

export const disputeSummaryRequestSchema = z.object({
  task_id: z.string().uuid(),
  submission_id: z.string().uuid(),
  reason: z.string().min(10),
})

export type SyncProfileInput = z.infer<typeof syncProfileSchema>
export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type FundTaskInput = z.infer<typeof fundTaskSchema>
export type SubmitTaskInput = z.infer<typeof submitTaskSchema>
export type DisputeInput = z.infer<typeof disputeSchema>
export type ReleasePaymentInput = z.infer<typeof releasePaymentSchema>
export type RequestAIReviewInput = z.infer<typeof requestAIReviewSchema>
export type TaskBuilderRequestInput = z.infer<typeof taskBuilderRequestSchema>
