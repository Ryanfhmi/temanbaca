'use client'

import { useId } from 'react'
import { FONT_SIZE_MAX, FONT_SIZE_MIN, FONT_SIZE_STEP } from '@/lib/reading-preferences'

type FontSizeSliderProps = {
  value: number
  onChange: (value: number) => void
}

export function FontSizeSlider({ value, onChange }: FontSizeSliderProps) {
  const inputId = useId()

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="flex items-center justify-between text-base font-semibold">
        <span>Ukuran huruf</span>
        <span className="tabular-nums">{value}</span>
      </label>
      <input
        id={inputId}
        type="range"
        min={FONT_SIZE_MIN}
        max={FONT_SIZE_MAX}
        step={FONT_SIZE_STEP}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-12 w-full cursor-pointer accent-primary"
      />
    </div>
  )
}
