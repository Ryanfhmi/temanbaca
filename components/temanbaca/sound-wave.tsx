'use client'

import { motion, useReducedMotion } from 'motion/react'

const BAR_DELAYS = [0, 0.15, 0.3]

type SoundWaveProps = {
  active: boolean
}

/** Three bars that move while audio plays and rest still when it does not. */
export function SoundWave({ active }: SoundWaveProps) {
  const reduceMotion = useReducedMotion()
  const isMoving = active && !reduceMotion

  return (
    <span aria-hidden="true" className="flex h-5 items-center gap-0.5">
      {BAR_DELAYS.map((delay, index) => (
        <motion.span
          key={index}
          className="h-full w-1 rounded-full bg-current"
          animate={isMoving ? { scaleY: [0.35, 1, 0.35] } : { scaleY: 0.6 }}
          transition={{ duration: 0.8, repeat: isMoving ? Infinity : 0, ease: 'easeInOut', delay }}
        />
      ))}
    </span>
  )
}
