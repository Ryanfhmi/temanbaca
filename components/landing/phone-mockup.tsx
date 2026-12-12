'use client'

import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { animate, motion, useReducedMotion } from 'motion/react'
import type { CilState } from '@/components/temanbaca/cil'
import { DURATION, EASE_OUT, SHEET_SPRING } from '@/lib/motion-tokens'

const SENTENCE_BEFORE = 'Ayam kecil pergi ke kebun dan melihat '
const UNDERLINED_WORD = 'matahari'
const SENTENCE_AFTER = ' terbit.'
const SYLLABLES = 'ma · ta · ha · ri'

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

type PhoneMockupProps = {
  onPhaseChange?: (mood: CilState) => void
}

/** Loops every ~6s: the practice underline draws in, the syllable sheet rises, then Cil cheers as it falls. */
export function PhoneMockup({ onPhaseChange }: PhoneMockupProps) {
  const reduceMotion = useReducedMotion()
  const underlineRef = useRef<HTMLSpanElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const phaseRef = useRef(onPhaseChange)

  useEffect(() => {
    phaseRef.current = onPhaseChange
  })

  useEffect(() => {
    const underline = underlineRef.current
    const sheet = sheetRef.current
    if (!underline || !sheet || reduceMotion) return

    let isActive = true
    const playCycle = async () => {
      while (isActive) {
        phaseRef.current?.('idle')
        animate(underline, { scaleX: 0 }, { duration: 0 })
        animate(sheet, { y: '100%' }, { duration: 0 })
        await wait(500)
        if (!isActive) return
        phaseRef.current?.('listening')
        await animate(underline, { scaleX: 1 }, { duration: DURATION.slow, ease: EASE_OUT })
        await wait(800)
        if (!isActive) return
        phaseRef.current?.('thinking')
        await animate(sheet, { y: '0%' }, SHEET_SPRING)
        await wait(2400)
        if (!isActive) return
        phaseRef.current?.('cheer')
        await animate(sheet, { y: '100%' }, SHEET_SPRING)
        await wait(800)
      }
    }
    void playCycle()

    return () => {
      isActive = false
    }
  }, [reduceMotion])

  return (
    <div aria-hidden="true" className="w-full max-w-[18.5rem] rounded-[2.75rem] bg-foreground p-2 shadow-soft">
      <div className="relative aspect-[9/18] overflow-hidden rounded-[2.1rem] bg-background">
        <div className="flex items-center justify-between px-6 pt-6">
          <span className="flex size-9 items-center justify-center rounded-full bg-card shadow-soft">
            <ArrowLeft className="size-4" />
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-card text-base font-semibold shadow-soft">
            Aa
          </span>
        </div>

        <div className="mx-4 mt-4 rounded-3xl bg-card p-4 shadow-soft">
          <p className="text-lg font-semibold">Ayam di Kebun</p>
          <p lang="id" className="mt-2 text-[26px] leading-[1.7] tracking-[0.12em] text-foreground">
            {SENTENCE_BEFORE}
            <span className="relative inline-block">
              {UNDERLINED_WORD}
              <motion.span
                ref={underlineRef}
                initial={{ scaleX: reduceMotion ? 1 : 0 }}
                className="absolute inset-x-0 -bottom-1 h-[0.18em] origin-left rounded-full bg-accent"
              />
            </span>
            {SENTENCE_AFTER}
          </p>
        </div>

        <motion.div
          ref={sheetRef}
          initial={{ y: reduceMotion ? '0%' : '100%' }}
          className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-card px-6 pb-8 pt-4 shadow-soft"
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted" />
          <p className="text-center text-2xl font-semibold">{SYLLABLES}</p>
        </motion.div>
      </div>
    </div>
  )
}
