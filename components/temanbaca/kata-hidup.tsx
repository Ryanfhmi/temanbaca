'use client'

import { useEffect, useState } from 'react'
import { motion, type TargetAndTransition } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { iconForWord, type WordIconMotion } from './word-icons'

const SHOW_MS = 1200

/* Each preset plays once inside the 1.2s window. */
const PRESETS: Record<WordIconMotion, TargetAndTransition> = {
  rise: { y: [12, 0, 0], transition: { duration: 0.6, ease: 'easeOut' } },
  flap: { rotate: [0, -14, 10, -14, 10, 0], scaleY: [1, 0.85, 1, 0.85, 1, 1], transition: { duration: 0.9 } },
  swim: { x: [-10, 4, -2, 0], rotate: [-12, 8, -4, 0], transition: { duration: 0.9, ease: 'easeOut' } },
  roll: { x: [-16, 0], rotate: [-10, 0], transition: { duration: 0.6, ease: 'easeOut' } },
  bob: { y: [0, -5, 0, -5, 0], transition: { duration: 0.9, ease: 'easeInOut' } },
  twinkle: { scale: [0.4, 1.2, 1], rotate: [0, 18, 0], transition: { duration: 0.6, ease: 'easeOut' } },
  wiggle: { rotate: [0, -16, 14, -10, 0], transition: { duration: 0.8 } },
}

type KataHidupProps = {
  word: string
  className?: string
}

/** A tiny picture of the word that comes alive for 1.2s when the word passes. Reduced motion: fade only. */
export function KataHidup({ word, className = '' }: KataHidupProps) {
  const calm = useCalmMotion()
  const [visible, setVisible] = useState(true)
  const { Icon, motion: preset } = iconForWord(word)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), SHOW_MS)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none flex size-11 items-center justify-center rounded-full bg-primary-soft text-foreground shadow-soft ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: SHOW_MS / 1000, times: [0, 0.15, 0.8, 1] }}
    >
      <motion.span className="flex" animate={calm ? undefined : PRESETS[preset]}>
        <Icon className="size-6" />
      </motion.span>
    </motion.span>
  )
}
