import { cn } from '@/lib/utils'

type SectionLabelProps = {
  children: React.ReactNode
  className?: string
}

export const SectionLabel = ({ children, className }: SectionLabelProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full border border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--whop-orange)] backdrop-blur-md',
      className,
    )}
  >
    {children}
  </span>
)
