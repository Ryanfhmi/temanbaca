'use client'

import { useId } from 'react'
import { FONT_SIZE_MAX, FONT_SIZE_MIN, FONT_SIZE_STEP } from '@/lib/reading-preferences'
import { Slider } from '@/components/ui/slider'

type FontSizeSliderProps = {
  value: number
  onChange: (value: number) => void
}

export function FontSizeSlider({ value, onChange }: FontSizeSliderProps) {
  const labelId = useId()

  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-center justify-between text-base font-semibold">
        <span id={labelId}>Ukuran huruf</span>
        <span className="tabular-nums" aria-hidden="true">
          {value}
        </span>
      </p>
      <Slider
        aria-labelledby={labelId}
        thumbLabel="Ukuran huruf"
        min={FONT_SIZE_MIN}
        max={FONT_SIZE_MAX}
        step={FONT_SIZE_STEP}
        value={value}
        onValueChange={(next) => onChange(Array.isArray(next) ? next[0] : next)}
      />
    </div>
  )
}
