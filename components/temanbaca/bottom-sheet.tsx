'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, type PanInfo } from 'motion/react'
import { DURATION, EASE_OUT, SHEET_SPRING } from '@/lib/motion-tokens'

const DRAG_CLOSE_PX = 120
const DRAG_CLOSE_VELOCITY = 500

type BottomSheetProps = {
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

export function BottomSheet({ labelledBy, onClose, children }: BottomSheetProps) {
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    panelRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > DRAG_CLOSE_PX || info.velocity.y > DRAG_CLOSE_VELOCITY) onClose()
  }

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : DURATION.base, ease: EASE_OUT }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-foreground/30" onClick={onClose} />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.4 }}
        onDragEnd={handleDragEnd}
        initial={reduceMotion ? false : { y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={reduceMotion ? { duration: 0 } : SHEET_SPRING}
        className="relative flex max-h-[90dvh] w-full max-w-xl flex-col gap-6 overflow-y-auto rounded-t-3xl bg-card px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 shadow-2xl focus:outline-none"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
