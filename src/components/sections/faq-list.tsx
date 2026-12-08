import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '@/lib/site'
import { cn } from '@/lib/utils'

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq, index) => {
        const isOpen = open === index
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                className="focus-ring flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cn(
                    'text-base font-medium transition-colors md:text-lg',
                    isOpen ? 'text-ink' : 'text-ink/80',
                  )}
                >
                  {faq.question}
                </span>
                <span
                  className={cn(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                    isOpen
                      ? 'border-coral bg-coral text-white'
                      : 'border-border bg-white text-ink/60',
                  )}
                >
                  <Plus
                    className={cn(
                      'h-4 w-4 transition-transform duration-300',
                      isOpen && 'rotate-45',
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${index}`}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-6 pr-12 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
