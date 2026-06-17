import { cn } from '@/lib/utils'

type VisuallyHiddenProps = {
  children: React.ReactNode
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3'
  className?: string
}

export const VisuallyHidden = ({
  children,
  as: Tag = 'span',
  className,
}: VisuallyHiddenProps) => (
  <Tag className={cn('sr-only', className)}>{children}</Tag>
)
