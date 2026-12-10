'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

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

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-foreground/30" onClick={onClose} />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        initial={reduceMotion ? false : { y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
        className="relative flex max-h-[90dvh] w-full max-w-xl flex-col gap-6 overflow-y-auto rounded-t-3xl bg-card px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 shadow-2xl focus:outline-none"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
