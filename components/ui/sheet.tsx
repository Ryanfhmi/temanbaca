'use client'

import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'

import { cn } from '@/lib/utils'

/*
 * shadcn Sheet (base-nova) on Base UI Dialog: focus trap, Escape, outside press and scroll lock.
 * Overlay and Popup accept Base UI's `render` prop, so a caller can render them through motion
 * (see components/temanbaca/bottom-sheet.tsx) for spring and drag gestures.
 */
function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn('fixed inset-0 z-50 bg-foreground/30', className)}
      {...props}
    />
  )
}

function SheetPopup({
  className,
  side = 'bottom',
  ...props
}: SheetPrimitive.Popup.Props & { side?: 'bottom' | 'right' }) {
  return (
    <SheetPrimitive.Popup
      data-slot="sheet-content"
      data-side={side}
      className={cn(
        'fixed z-50 flex flex-col gap-6 overflow-y-auto bg-card text-card-foreground shadow-soft outline-none',
        'data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:mx-auto data-[side=bottom]:max-h-[90dvh] data-[side=bottom]:w-full data-[side=bottom]:max-w-xl data-[side=bottom]:rounded-t-3xl',
        'data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-full data-[side=right]:max-w-md',
        className,
      )}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn('text-lg font-semibold', className)} {...props} />
}

export { Sheet, SheetPortal, SheetOverlay, SheetPopup, SheetTitle }
