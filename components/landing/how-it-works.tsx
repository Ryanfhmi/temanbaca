import type { ReactNode } from 'react'
import { DemoNote } from '@/components/temanbaca/demo-note'
import type { DemoSentence } from '@/lib/api'
import type { LandingCopy } from '@/lib/landing-copy'
import { tokenize } from '@/lib/passage-tokens'
import { CilOnScroll } from './cil-on-scroll'
import { CilWithBook } from './cil-with-book'
import { Reveal } from './reveal'
import { SyllableTile, type TileTone } from './syllable-tile'

type HowItWorksProps = {
  copy: LandingCopy['how']
  sentence: DemoSentence
}

const CARD_TONES = ['bg-primary-soft', 'bg-senja-soft', 'bg-cil-brown text-background'] as const
const NUMBER_TONES = [
  'bg-cil-brown text-background',
  'bg-cil-brown text-background',
  'bg-background text-foreground',
] as const
const PICTURE_HEIGHTS = ['h-56 md:h-64', 'h-56 md:h-64', 'h-64'] as const
const TILE_TONES: TileTone[] = ['matahari', 'cream', 'senja']

/** Three steps, three colours, and Cil doing each step with a practice word from the demo above. */
export function HowItWorks({ copy, sentence }: HowItWorksProps) {
  const wordIndex = sentence.practiceIndexes[sentence.practiceIndexes.length - 1]
  const word = tokenize(sentence.text)[wordIndex].word

  const pictures: ReactNode[] = [
    <>
      <span className="absolute bottom-0 size-64 translate-y-1/4 rounded-full bg-primary" />
      <CilWithBook className="relative h-56 w-auto" />
    </>,
    <>
      <span className="absolute bottom-0 size-64 translate-y-1/4 rounded-full bg-senja" />
      <CilOnScroll state="thinking" className="mb-12 size-44" />
      <span
        lang="id"
        className="absolute inset-x-8 bottom-6 flex justify-center rounded-2xl bg-background px-4 pb-4 pt-3 text-2xl font-semibold tracking-[0.12em] text-foreground shadow-soft"
      >
        <span className="practice-word pb-[0.2em]">{word}</span>
      </span>
    </>,
    <>
      <span className="absolute bottom-0 size-64 translate-y-1/4 rounded-full bg-senja-soft" />
      <CilOnScroll state="encourage" className="size-44" />
      <span className="absolute inset-x-0 top-0 flex justify-center gap-2">
        {sentence.syllables[wordIndex].map((syllable, index) => (
          <SyllableTile
            key={index}
            tone={TILE_TONES[index % TILE_TONES.length]}
            className="md:max-lg:min-w-12 md:max-lg:px-2 md:max-lg:text-xl"
          >
            {syllable}
          </SyllableTile>
        ))}
      </span>
    </>,
  ]

  return (
    <section id="cara-kerja" aria-labelledby="how-heading" className="scroll-mt-16 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-8 md:gap-10 md:py-16">
        <Reveal>
          <h2 id="how-heading" className="text-balance text-center text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
        </Reveal>

        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal
                delay={index * 0.06}
                className={`flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl pt-6 ${CARD_TONES[index]}`}
              >
                <div className="flex flex-col gap-3 px-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xl font-bold ${NUMBER_TONES[index]}`}
                    >
                      {index + 1}
                    </span>
                    <h3 className="text-2xl font-semibold leading-snug">{step.title}</h3>
                  </div>
                  <p className="text-lg leading-relaxed">{step.body}</p>
                </div>
                <div aria-hidden="true" className={`relative flex items-end justify-center ${PICTURE_HEIGHTS[index]}`}>
                  {pictures[index]}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <DemoNote label={copy.demoLabel} className="justify-center text-center">
          {copy.demoNote}
        </DemoNote>
      </div>
    </section>
  )
}
