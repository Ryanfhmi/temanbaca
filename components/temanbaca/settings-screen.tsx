'use client'

import { useEffect, useId, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { MOTION_OPTIONS, setMotionPreference } from '@/lib/motion-preference'
import {
  BACKGROUND_OPTIONS,
  DEFAULT_PREFERENCES,
  LETTER_SPACING_OPTIONS,
  readingTextStyle,
  type ReadingPreferences,
} from '@/lib/reading-preferences'
import { FontSizeSlider } from './font-size-slider'
import { OptionGroup } from './option-group'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'

type SettingsScreenProps = {
  preferences: ReadingPreferences
  demoMode: boolean
  onChange: (next: ReadingPreferences) => void
  onDemoModeChange: (enabled: boolean) => void
  onBack: () => void
}

const SAMPLE_TEXT = 'Pagi ini ayam kecil pergi ke kebun. Ia makan biji dan minum air segar.'

export function SettingsScreen({ preferences, demoMode, onChange, onDemoModeChange, onBack }: SettingsScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const demoHeadingId = useId()
  const calm = useCalmMotion()

  const resetAll = () => {
    onChange(DEFAULT_PREFERENCES)
    setMotionPreference(null)
  }

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-4 pb-12 pt-6 sm:px-8">
      <header className="flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className={buttonClass('secondary', 'icon-lg', 'focus-visible:outline-offset-4')}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold focus:outline-none sm:text-3xl">
          Pengaturan tampilan
        </h1>
      </header>

      <Card as="section" aria-labelledby="preview-heading">
        <CardHeader>
          <CardTitle id="preview-heading">Contoh tulisan</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p
            lang="id"
            className="max-w-[38ch] rounded-2xl p-4 text-left text-foreground transition-colors duration-300 motion-reduce:transition-none"
            style={{ ...readingTextStyle(preferences), backgroundColor: preferences.background }}
          >
            {SAMPLE_TEXT}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Warna latar berlaku di semua layar. Ukuran dan jarak huruf berlaku pada tulisan bacaan.
          </p>
        </CardContent>
      </Card>

      <Card as="section" aria-label="Pilihan tampilan">
        <CardContent className="flex flex-col gap-6">
          <FontSizeSlider
            value={preferences.fontSize}
            onChange={(fontSize) => onChange({ ...preferences, fontSize })}
          />
          <OptionGroup
            legend="Jarak huruf"
            options={LETTER_SPACING_OPTIONS}
            selected={preferences.letterSpacing}
            onSelect={(letterSpacing) => onChange({ ...preferences, letterSpacing })}
          />
          <OptionGroup
            legend="Warna latar"
            options={BACKGROUND_OPTIONS}
            selected={preferences.background}
            onSelect={(background) => onChange({ ...preferences, background })}
          />
          <div className="flex flex-col gap-2">
            <OptionGroup
              legend="Gerakan"
              options={MOTION_OPTIONS}
              selected={calm ? 'tenang' : 'hidup'}
              onSelect={setMotionPreference}
            />
            <p className="text-base leading-relaxed text-muted-foreground">
              {calm ? 'Cil diam dan layar tidak bergeser.' : 'Cil berkedip dan bergerak pelan.'}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Mengikuti pengaturan perangkat kecuali kamu memilih sendiri.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card as="section" aria-labelledby={demoHeadingId}>
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <CardTitle id={demoHeadingId}>Mode demo (tanpa mikrofon)</CardTitle>
            <CardDescription>
              Rekaman disimulasikan selama beberapa detik. Cocok untuk mencoba tanpa mikrofon.
            </CardDescription>
          </div>
          <Switch
            checked={demoMode}
            onCheckedChange={(checked) => onDemoModeChange(checked)}
            aria-labelledby={demoHeadingId}
            className="shrink-0"
          />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className={buttonClass('default', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Selesai
        </button>
        <button
          type="button"
          onClick={resetAll}
          className={buttonClass('secondary', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Kembalikan ke awal
        </button>
      </div>
    </main>
  )
}
