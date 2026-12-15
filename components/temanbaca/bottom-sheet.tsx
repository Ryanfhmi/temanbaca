'use client'

import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { motion, type PanInfo } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { DURATION, EASE_OUT, SHEET_SPRING } from '@/lib/motion-tokens'
import { Sheet, SheetOverlay, SheetPopup, SheetPortal } from '@/components/ui/sheet'

const DRAG_CLOSE_PX = 120
const DRAG_CLOSE_VELOCITY = 500
const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

/* Base UI's focus guards can let Tab slip out to <body>, so Tab and Shift+Tab are wrapped explicitly. */
function useTabWrap(panelRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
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
  }, [panelRef])
}

type BottomSheetProps = {
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

/**
 * Bottom sheet built on the shadcn Sheet (Base UI Dialog handles focus, Escape and the backdrop).
 * The panel renders through motion: it springs up (or only fades in when motion is calm), and dragging it down far or fast enough closes it.
 * Mount it inside AnimatePresence so the exit animation plays.
 */
export function BottomSheet({ labelledBy, onClose, children }: BottomSheetProps) {
  const calm = useCalmMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  useTabWrap(panelRef)

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > DRAG_CLOSE_PX || info.velocity.y > DRAG_CLOSE_VELOCITY) onClose()
  }

  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <SheetPortal>
        <SheetOverlay
          render={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
            />
          }
        />
        <SheetPopup
          ref={panelRef}
          side="bottom"
          aria-labelledby={labelledBy}
          initialFocus={() => document.getElementById(labelledBy)}
          className="px-6 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]"
          render={
            <motion.div
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={handleDragEnd}
              initial={calm ? { opacity: 0 } : { y: '100%' }}
              animate={calm ? { opacity: 1 } : { y: 0 }}
              exit={calm ? { opacity: 0 } : { y: '100%' }}
              transition={calm ? { duration: DURATION.base } : SHEET_SPRING}
            />
          }
        >
          {children}
        </SheetPopup>
      </SheetPortal>
    </Sheet>
  )
}
