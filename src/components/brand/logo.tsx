import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  /** Use the light-on-dark variant for the ink footer/CTA bands. */
  inverted?: boolean
}

/**
 * Plain text wordmark. "Shift" carries the brand accent — the idea of moving
 * from attention to income.
 */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex text-[1.15rem] font-semibold tracking-[-0.045em]',
        className,
      )}
    >
      <span className={inverted ? 'text-cream' : 'text-ink'}>CreatorShift</span>
      <span className={inverted ? 'text-coral' : 'text-coral-ink'}>Media</span>
    </span>
  )
}
