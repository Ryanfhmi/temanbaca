import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/* Flat variants nudge down 1px on press. */
const FLAT_PRESS = 'active:not-aria-[haspopup]:translate-y-px'

/*
 * Tactile variants: a 4px bottom edge that collapses on press while the face drops 4px (120ms).
 * `press-3d` opts these buttons out of the global scale-on-press in globals.css.
 * The pill sizes shrink their min-height and add a 4px margin while pressed, so the layout box
 * keeps its height and nothing around the button moves.
 */
const TACTILE_PRESS =
  'press-3d border-b-4 transition-[transform,border-width,min-height,margin,filter,background-color] duration-120 ease-out active:not-disabled:translate-y-1 active:not-disabled:border-b-0'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `${TACTILE_PRESS} border-primary border-b-primary-pressed bg-primary text-primary-foreground hover:brightness-[0.97]`,
        outline: `${FLAT_PRESS} border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50`,
        secondary: `${TACTILE_PRESS} border-border bg-card text-foreground hover:bg-secondary aria-expanded:bg-secondary`,
        ghost: `${FLAT_PRESS} hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50`,
        destructive: `${FLAT_PRESS} bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40`,
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        pill: 'min-h-12 gap-2 rounded-full px-6 text-lg font-semibold active:not-disabled:mb-1 active:not-disabled:min-h-11',
        'pill-lg':
          'min-h-14 gap-3 rounded-full px-8 text-lg font-semibold active:not-disabled:mb-1 active:not-disabled:min-h-13',
        default: 'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-8',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg',
        'icon-lg':
          "size-12 rounded-full p-0 text-lg font-semibold active:not-disabled:mb-1 active:not-disabled:h-11 [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

type ButtonVariantProps = VariantProps<typeof buttonVariants>

/** Variant classes for native <button> and <a> elements, with conflicting utilities merged. */
function buttonClass(
  variant: ButtonVariantProps['variant'],
  size: ButtonVariantProps['size'],
  className?: string,
): string {
  return cn(buttonVariants({ variant, size }), className)
}

export { Button, buttonClass, buttonVariants }
