export const FRAME_COUNT = 241

export const getFramePath = (index: number) => {
  const padded = String(index + 1).padStart(4, '0')
  return `/frames/frame_${padded}.jpg`
}

export const HERO_COPY_STAGES = [
  {
    start: 0,
    end: 0.15,
    label: 'WHOPPER',
    headline: 'The operating system for earning online.',
    pillars: [
      'Businesses create tasks.',
      'Workers complete them.',
      'AI reviews them.',
      'Crypto settles them.',
    ],
    isDefault: true,
  },
  {
    start: 0.15,
    end: 0.3,
    headline: 'Every opportunity starts somewhere.',
    hint: 'It begins with a single funded task.',
  },
  {
    start: 0.3,
    end: 0.45,
    headline: 'Businesses create work.',
    hint: 'Post deliverables. Lock escrow. Ship faster.',
  },
  {
    start: 0.45,
    end: 0.6,
    headline: 'Workers create value.',
    hint: 'Claim tasks matched to your skills.',
  },
  {
    start: 0.6,
    end: 0.75,
    headline: 'AI verifies quality.',
    hint: 'Every submission scored in seconds.',
  },
  {
    start: 0.75,
    end: 1,
    headline: 'Value becomes income.',
    hint: 'USDC hits your wallet on approval.',
  },
] as const

export const HERO_STATS = [
  { label: 'Paid Today', value: '$2.4M' },
  { label: 'Tasks Completed', value: '12,481' },
  { label: 'Average AI Score', value: '98.4' },
  { label: 'Workers Online', value: '8,321' },
] as const

export const HOW_IT_WORKS_STEPS = [
  { step: 1, title: 'Create task', description: 'Define deliverables and set your budget.' },
  { step: 2, title: 'Fund escrow', description: 'USDC locked until work is verified.' },
  { step: 3, title: 'Complete work', description: 'Workers claim and deliver quality output.' },
  { step: 4, title: 'Release payment', description: 'AI approves, crypto settles instantly.' },
] as const

export const AI_REVIEW_METRICS = [
  { label: 'Quality Score', value: 98.4, suffix: '' },
  { label: 'Requirements Met', value: 100, suffix: '%' },
  { label: 'Fraud Score', value: 2.1, suffix: '%' },
  { label: 'Recommendation', value: 0, suffix: '', text: 'Approve' },
] as const

export const SKILL_DNA_SKILLS = [
  { name: 'Copywriting', value: 92 },
  { name: 'Programming', value: 88 },
  { name: 'Research', value: 95 },
  { name: 'Design', value: 84 },
  { name: 'Marketing', value: 90 },
] as const

export const MARKETPLACE_TASKS = [
  { title: 'Landing Page Audit', amount: '$120' },
  { title: 'Product Research', amount: '$75' },
  { title: 'UI Design', amount: '$300' },
  { title: 'Testing Task', amount: '$50' },
  { title: 'Marketing Campaign', amount: '$500' },
] as const
