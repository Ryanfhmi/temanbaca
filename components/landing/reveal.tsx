'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { isMotionCalm } from '@/lib/motion-preference'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Fades in and rises 16px the first time it scrolls into view. Content is visible by default: the
 * server renders it at full opacity, so it shows without JavaScript. After hydration, and only when
 * reduced motion is off, an element still below the fold is hidden and revealed on scroll; anything
 * already on screen stays put, so nothing flickers.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalmMotion()
  const isInView = useInView(ref, { once: true, margin: '0px 0px -64px 0px' })
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (isMotionCalm() || !element) return
    if (element.getBoundingClientRect().top > window.innerHeight) setArmed(true)
  }, [calm])

  const hidden = armed && !isInView && !calm

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: DURATION.slow, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
