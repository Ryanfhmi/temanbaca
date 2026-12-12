'use client'

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/*
 * shadcn Toggle (base-nova), rethemed as TemanBaca chips: 48px pills; pressed = yellow.
 * `default` sits inside a card (cream chip), `surface` sits on the page background (white chip).
 */
const toggleVariants = cva(
  "group/toggle inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium whitespace-nowrap transition-colors outline-none focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50 data-pressed:bg-primary data-pressed:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: 'bg-secondary text-foreground hover:bg-muted',
        surface: 'border border-border bg-card text-foreground hover:bg-secondary data-pressed:border-primary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Toggle({
  className,
  variant = 'default',
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return <TogglePrimitive data-slot="toggle" className={cn(toggleVariants({ variant }), className)} {...props} />
}

export { Toggle, toggleVariants }
