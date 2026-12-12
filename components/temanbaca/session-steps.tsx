'use client'

import { motion, useReducedMotion } from 'motion/react'

export type SessionStep = 'dengar' | 'baca' | 'latih' | 'selesai'

const STEPS: { id: SessionStep; label: string }[] = [
  { id: 'dengar', label: 'Dengar' },
  { id: 'baca', label: 'Baca' },
  { id: 'latih', label: 'Latih' },
  { id: 'selesai', label: 'Selesai' },
]

const FILL_SPRING = { type: 'spring', stiffness: 170, damping: 20 } as const
const DONE_OPACITY = 0.4

type SessionStepsProps = {
  current: SessionStep
  className?: string
}

/** Four small segments above the card. The current step fills with yellow; finished steps keep a soft fill. */
export function SessionSteps({ current, className = '' }: SessionStepsProps) {
  const reduceMotion = useReducedMotion()
  const currentIndex = STEPS.findIndex((step) => step.id === current)

  return (
    <nav aria-label="Langkah latihan" className={className}>
      <ol className="grid grid-cols-4 gap-1.5">
        {STEPS.map((step, index) => {
          const status = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
          const filled = status !== 'upcoming'
          const opacity = status === 'done' ? DONE_OPACITY : 1

          return (
            <li
              key={step.id}
              aria-current={status === 'current' ? 'step' : undefined}
              className="flex flex-col gap-1"
            >
              <span aria-hidden="true" className="relative h-2 overflow-hidden rounded-full bg-muted">
                {reduceMotion ? (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-primary"
                    initial={status === 'current' ? { opacity: 0 } : false}
                    animate={{ opacity: filled ? opacity : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                ) : (
                  <motion.span
                    className="absolute inset-0 origin-left rounded-full bg-primary"
                    initial={status === 'current' ? { scaleX: 0, opacity: 1 } : false}
                    animate={{ scaleX: filled ? 1 : 0, opacity }}
                    transition={{ scaleX: FILL_SPRING, opacity: { duration: 0.3 } }}
                  />
                )}
              </span>
              <span
                className={`text-sm leading-tight ${
                  status === 'current' ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground'
                }`}
              >
                {step.label}
                {status === 'done' && <span className="sr-only">, selesai</span>}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
