'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion-tokens'

type CountUpProps = {
  to: number
  suffix?: string
  /** BCP 47 locale for digit grouping, e.g. 'id-ID' gives 18.654 and 'en-GB' gives 18,654. */
  locale: string
}

/**
 * Shows the final number by default (server render, no JavaScript, reduced motion). After hydration,
 * a number still below the fold resets to 0 and counts up once it scrolls into view.
 */
export function CountUp({ to, suffix = '', locale }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -64px 0px' })
  const reduceMotion = useReducedMotion()
  const [counted, setCounted] = useState<number | null>(null)

  useEffect(() => {
    const element = ref.current
    if (reduceMotion !== false || !element) return
    if (element.getBoundingClientRect().top > window.innerHeight) setCounted(0)
  }, [reduceMotion])

  const armed = counted !== null

  useEffect(() => {
    if (!armed || !isInView || reduceMotion !== false) return
    const controls = animate(0, to, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (latest) => setCounted(Math.round(latest)),
    })
    return () => controls.stop()
  }, [armed, isInView, reduceMotion, to])

  return (
    <span ref={ref}>
      {new Intl.NumberFormat(locale).format(counted ?? to)}
      {suffix}
    </span>
  )
}
