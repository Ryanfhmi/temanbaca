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
import { Cil } from '@/components/temanbaca/cil'
import { PassageText } from '@/components/temanbaca/passage-text'
import { SplitSection } from './split-section'

const POP_SPRING = { type: 'spring', stiffness: 420, damping: 22 } as const
const CHIP_STAGGER_S = 0.06

type MiniDemoProps = {
  copy: LandingCopy['demo']
  sentence: DemoSentence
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
    <SplitSection
      id="coba"
      title={copy.title}
      body={copy.body}
      pictureSide="left"
      className="bg-background"
      picture={
        <div className="mx-auto flex w-full max-w-md md:max-w-none flex-col items-center">
          <Cil once state={spokenSyllable === null || calm ? 'idle' : 'listening'} className="size-36" />
          <div className="w-full overflow-hidden rounded-3xl border border-warm-border bg-primary-soft">
            <div className="p-6">
              <PassageText
                text={sentence.text}
                syllables={sentence.syllables}
                style={readingTextStyle(DEFAULT_PREFERENCES)}
                practiceIndexes={new Set(sentence.practiceIndexes)}
                onPracticeSelect={select}
                practiceHint="Dengar suku katanya"
              />
            </div>
            <div className="flex min-h-40 flex-col items-center justify-center gap-4 border-t border-warm-border bg-background p-6">
              {selected === null ? (
                <p className="text-balance text-center text-lg leading-relaxed">{copy.hint}</p>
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
                      className={`flex min-h-12 min-w-14 items-center justify-center rounded-2xl px-4 text-2xl font-semibold transition-colors ${
                        spokenSyllable === index ? 'bg-primary' : 'bg-primary-soft'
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
      }
    />
  )
}
