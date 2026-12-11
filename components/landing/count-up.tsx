'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion-tokens'

type CountUpProps = {
  to: number
  suffix?: string
}

export function CountUp({ to, suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-64px' })
  const reduceMotion = useReducedMotion()
  const [counted, setCounted] = useState(0)
  const shown = reduceMotion ? to : counted

  useEffect(() => {
    if (!isInView || reduceMotion) return
    const controls = animate(0, to, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (latest) => setCounted(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, reduceMotion, to])

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  )
}
