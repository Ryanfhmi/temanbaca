'use client'

import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { Cil, type CilLook, type CilState } from '@/components/temanbaca/cil'

type CilOnScrollProps = {
  state: CilState
  look?: CilLook
  className?: string
}

/** Cil takes the pose once, when nearly all of Cil is on screen, and then holds it. */
export function CilOnScroll({ state, look, className }: CilOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.8 })
  const calm = useCalmMotion()

  return (
    <div ref={ref} className={`relative shrink-0 ${className ?? ''}`}>
      <Cil once state={isInView || calm ? state : 'idle'} look={look} className="block size-full" />
    </div>
  )
}
