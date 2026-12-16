'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import type { DemoSentence } from '@/lib/api'
import { checkSpeechSupport, playWordSlowly, type Playback, type SpeechSupport } from '@/lib/audio'
import type { LandingCopy } from '@/lib/landing-copy'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { tokenize } from '@/lib/passage-tokens'
import { DEFAULT_PREFERENCES, readingTextStyle } from '@/lib/reading-preferences'
import { Cil, COAT, INK } from '@/components/temanbaca/cil'
import { PassageText } from '@/components/temanbaca/passage-text'
import { HillEdge } from './hill-edge'
import { Reveal } from './reveal'

const POP_SPRING = { type: 'spring', stiffness: 420, damping: 22 } as const
const CHIP_STAGGER_S = 0.06
const DEMO_FONT_SIZE = 30

type MiniDemoProps = {
  copy: LandingCopy['demo']
  sentence: DemoSentence
}

/** Cil's arm over the top edge of the card, pointing at the first practice words. It stays above the text. */
function PointingHoof() {
  return (
    <svg
      viewBox="0 0 72 60"
      aria-hidden="true"
      className="absolute left-1/2 top-0 w-20 -translate-x-[5.25rem] -translate-y-4 md:w-24 md:-translate-x-[6.25rem]"
    >
      <path d="M62 14 Q44 14 26 36" fill="none" stroke={COAT} strokeWidth={17} strokeLinecap="round" />
      <path d="M27 35 L18 46" stroke={INK} strokeWidth={17} strokeLinecap="round" />
    </svg>
  )
}

/** The real practice interaction in one sentence. Chips appear in their own panel, so the sentence never moves. */
export function MiniDemo({ copy, sentence }: MiniDemoProps) {
  const calm = useCalmMotion()
  const playbackRef = useRef<Playback | null>(null)
  const [support, setSupport] = useState<SpeechSupport | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [spokenSyllable, setSpokenSyllable] = useState<number | null>(null)

  useEffect(() => {
    let isMounted = true
    void checkSpeechSupport().then((result) => {
      if (isMounted) setSupport(result)
    })
    return () => {
      isMounted = false
      playbackRef.current?.stop()
    }
  }, [])

  const word = selected === null ? '' : tokenize(sentence.text)[selected].word
  const syllables = selected === null ? [] : sentence.syllables[selected]
  const hasVoice = support === null || support === 'ready'

  const select = (index: number) => {
    setSelected(index)
    if (!hasVoice) return
    const { word: text } = tokenize(sentence.text)[index]
    playbackRef.current = playWordSlowly(text, sentence.syllables[index].length, setSpokenSyllable)
  }

  return (
    <section id="coba" aria-labelledby="coba-heading" className="relative scroll-mt-16 overflow-hidden bg-senja-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-24 pt-10 sm:px-8 md:pb-32 md:pt-14">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <h2 id="coba-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
          <p className="max-w-[44ch] text-balance text-lg leading-relaxed">{copy.body}</p>
        </Reveal>

        <div className="relative z-10 mt-4 flex w-full max-w-3xl flex-col items-center">
          <Cil
            once
            look="left"
            state={spokenSyllable === null || calm ? 'idle' : 'listening'}
            className="-mb-4 size-44 md:size-52"
          />
          <div className="relative w-full rounded-3xl bg-background shadow-soft">
            <PointingHoof />
            <div className="flex justify-center px-6 pb-8 pt-14 sm:px-10">
              <PassageText
                text={sentence.text}
                syllables={sentence.syllables}
                style={readingTextStyle({ ...DEFAULT_PREFERENCES, fontSize: DEMO_FONT_SIZE })}
                practiceIndexes={new Set(sentence.practiceIndexes)}
                onPracticeSelect={select}
                practiceHint="Dengar suku katanya"
              />
            </div>
            <div className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-b-3xl bg-primary-soft p-6">
              {selected === null ? (
                <p className="text-balance text-center text-xl font-semibold leading-relaxed">{copy.hint}</p>
              ) : (
                <ul
                  key={selected}
                  aria-label={`${copy.syllablesOf} ${word}`}
                  className="flex flex-wrap justify-center gap-2"
                >
                  {syllables.map((syllable, index) => (
                    <motion.li
                      key={index}
                      lang="id"
                      initial={calm ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={
                        calm
                          ? { duration: DURATION.base, ease: EASE_OUT }
                          : { ...POP_SPRING, delay: index * CHIP_STAGGER_S }
                      }
                      className={`flex min-h-14 min-w-16 items-center justify-center rounded-lg px-3 text-2xl font-semibold transition-colors md:text-3xl ${
                        spokenSyllable === index ? 'bg-primary' : 'bg-background'
                      }`}
                    >
                      {syllable}
                    </motion.li>
                  ))}
                </ul>
              )}
              <p role="status" className="text-center text-base leading-relaxed empty:hidden">
                {selected !== null && !hasVoice ? copy.noVoice : null}
              </p>
            </div>
          </div>
        </div>
      </div>
      <HillEdge className="absolute inset-x-0 bottom-0 h-14 -scale-x-100 fill-background md:h-20" />
    </section>
  )
}
