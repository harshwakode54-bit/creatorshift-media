import { cn } from '@/lib/utils'

type LogoMarkProps = {
  className?: string
  /** Use the light-on-dark variant for the ink footer/CTA bands. */
  inverted?: boolean
}

/**
 * Three rising bars = content, reach, revenue.
 * Each bar shifts right as it grows — the "shift" in CreatorShift.
 */
export function LogoMark({ className, inverted = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn('h-9 w-9', className)}
    >
      <rect
        width="40"
        height="40"
        rx="11"
        fill={inverted ? '#FBF7F2' : '#101828'}
      />
      <rect
        x="9.5"
        y="22"
        width="5.5"
        height="9"
        rx="2.75"
        fill={inverted ? '#101828' : '#FBF7F2'}
        opacity="0.55"
      />
      <rect
        x="17.25"
        y="16"
        width="5.5"
        height="15"
        rx="2.75"
        fill={inverted ? '#101828' : '#FBF7F2'}
        opacity="0.85"
      />
      <rect x="25" y="9" width="5.5" height="22" rx="2.75" fill="#FF5A36" />
    </svg>
  )
}

type LogoProps = {
  className?: string
  inverted?: boolean
}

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
