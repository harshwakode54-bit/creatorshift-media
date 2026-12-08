import { marqueeItems } from '@/lib/site'

export function Marquee() {
  const loop = [...marqueeItems, ...marqueeItems]

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-border/70 bg-cream py-4 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee items-center gap-8 motion-reduce:animate-none">
        {loop.map((label, index) => (
          <span
            key={`${label}-${index}`}
            className="flex shrink-0 items-center gap-8 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ink/70"
          >
            {label}
            <span className="h-1 w-1 rounded-full bg-coral" />
          </span>
        ))}
      </div>
    </div>
  )
}
