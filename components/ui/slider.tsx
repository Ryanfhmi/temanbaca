'use client'

import { Slider as SliderPrimitive } from '@base-ui/react/slider'

import { cn } from '@/lib/utils'

type SliderProps = SliderPrimitive.Root.Props & {
  /** Accessible name for the thumb, e.g. the visible label text. */
  thumbLabel?: string
}

/*
 * shadcn Slider (base-nova), sized for children: 8px track, 32px ink-outlined thumb,
 * and a 48px tall hit area.
 */
function Slider({ className, defaultValue, value, min = 0, max = 100, thumbLabel, ...props }: SliderProps) {
  const values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [value ?? defaultValue ?? min]

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn('w-full', className)}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex h-12 w-full touch-none items-center select-none data-disabled:opacity-50">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-2 w-full grow overflow-hidden rounded-full bg-muted select-none"
        >
          <SliderPrimitive.Indicator data-slot="slider-range" className="h-full bg-cil-brown select-none" />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            getAriaLabel={thumbLabel ? () => thumbLabel : undefined}
            className="relative block size-8 shrink-0 rounded-full border-2 border-foreground bg-card shadow-soft select-none after:absolute after:-inset-2 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
