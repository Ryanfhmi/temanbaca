'use client'

import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

import { cn } from '@/lib/utils'

/*
 * shadcn Switch (base-nova), sized for children: 48px tall track, 40px thumb.
 * The thumb has an ink outline so its position reads on both the yellow and the neutral track.
 */
function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'peer group/switch relative inline-flex h-12 w-20 shrink-0 items-center rounded-full p-1 transition-colors duration-150 outline-none focus-visible:outline-offset-4 data-checked:bg-primary data-unchecked:bg-muted data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-10 rounded-full border-2 border-foreground bg-card shadow-soft transition-transform duration-150 data-checked:translate-x-8 data-unchecked:translate-x-0"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
