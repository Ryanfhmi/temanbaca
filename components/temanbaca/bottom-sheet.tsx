'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, type PanInfo } from 'motion/react'
import { DURATION, EASE_OUT, SHEET_SPRING } from '@/lib/motion-tokens'

const DRAG_CLOSE_PX = 120
const DRAG_CLOSE_VELOCITY = 500
const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

type BottomSheetProps = {
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

export function BottomSheet({ labelledBy, onClose, children }: BottomSheetProps) {
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const returnFocusTarget = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.getElementById(labelledBy)?.focus()
    return () => returnFocusTarget?.focus()
  }, [labelledBy])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      const panel = panelRef.current
      if (event.key !== 'Tab' || !panel) return

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => !element.hasAttribute('disabled'),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const isInside = active !== null && panel.contains(active)

      if (event.shiftKey && (active === first || !isInside)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !isInside)) {
        event.preventDefault()
        first.focus()
      }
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
