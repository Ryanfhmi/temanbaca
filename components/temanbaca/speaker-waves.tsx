'use client'

import { motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'

const ARCS = ['M17 9.5a3.6 3.6 0 0 1 0 5', 'M20 7a7.2 7.2 0 0 1 0 10', 'M23 4.5a10.8 10.8 0 0 1 0 15']
const ARC_STAGGER_S = 0.15
const PULSE_S = 0.9

type SpeakerWavesProps = {
  playing: boolean
  className?: string
}

/** Speaker with three sound-wave arcs. The arcs pulse outward only while audio plays; under reduced motion they only fade. */
export function SpeakerWaves({ playing, className = 'size-5' }: SpeakerWavesProps) {
  const calm = useCalmMotion()

  return (
    <svg
      viewBox="0 0 26 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M3 9.5h3.5L11.5 5v14l-5-4.5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" fill="currentColor" />
      {ARCS.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          style={{ transformBox: 'view-box', transformOrigin: '11px 12px' }}
          initial={false}
          animate={
            playing
              ? calm
                ? { opacity: [0.35, 1, 0.35] }
                : { opacity: [0.25, 1, 0.25], scale: [0.92, 1.06, 0.92] }
              : { opacity: 1, scale: 1 }
          }
          transition={
            playing
              ? { duration: PULSE_S, repeat: Infinity, ease: 'easeInOut', delay: index * ARC_STAGGER_S }
              : { duration: 0.2 }
          }
        />
      ))}
    </svg>
  )
}
