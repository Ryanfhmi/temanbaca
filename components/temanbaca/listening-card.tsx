'use client'

import { motion, useReducedMotion } from 'motion/react'

const DOT_COUNT = 5

export function ListeningCard() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      role="status"
      aria-live="polite"
      className="flex min-h-80 flex-col items-center justify-center gap-8 rounded-3xl bg-card p-8 text-center shadow-sm"
    >
      <div aria-hidden="true" className="flex h-12 items-end gap-3">
        {Array.from({ length: DOT_COUNT }, (_, index) => (
          <motion.span
            key={index}
            className="size-3.5 rounded-full bg-primary"
            animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }}
          />
        ))}
      </div>
      <p className="text-xl font-semibold leading-relaxed">TemanBaca sedang mendengarkan bacaanmu…</p>
    </section>
  )
}
