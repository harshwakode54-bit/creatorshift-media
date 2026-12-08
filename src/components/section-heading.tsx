import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-coral-ink">
          <span aria-hidden className="h-px w-6 bg-coral" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl md:text-[2.85rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-pretty text-base leading-relaxed text-muted-foreground md:text-lg',
            align === 'center' ? 'max-w-2xl' : 'max-w-[58ch]',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
