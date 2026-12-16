'use client'

import { useState, type ReactNode } from 'react'
import { ChevronDown, Ear, LockKeyhole } from 'lucide-react'
import type { LandingCopy } from '@/lib/landing-copy'
import { DemoNote } from '@/components/temanbaca/demo-note'
import { Sticker } from '@/components/temanbaca/sticker'
import { buttonClass } from '@/components/ui/button'
import { CilOnScroll } from './cil-on-scroll'
import { Reveal } from './reveal'

type SafeForChildrenProps = {
  copy: LandingCopy['safe']
  demoNote: { label: string; text: string }
}

const DETAILS_ID = 'aman-selengkapnya'
const SUN_STICKER = 'p03'

/** One per promise, in the order of `copy.items`. The word and the sticker are the real ones from the app. */
const VISUALS: ReactNode[] = [
  <span key="word" lang="id" className="practice-word pb-[0.2em] text-base font-semibold">
    bersinar
  </span>,
  <Sticker key="sticker" passageId={SUN_STICKER} />,
  <Ear key="ear" className="size-9 sm:size-10" />,
  <LockKeyhole key="lock" className="size-9 sm:size-10" />,
]

/**
 * Four promises, each one line long, with the longer explanations behind one button.
 * Cil sits on the first card on a phone, on the second card on a tablet, and on the brown band below on a desktop.
 */
export function SafeForChildren({ copy, demoNote }: SafeForChildrenProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id="aman" aria-labelledby="aman-heading" className="scroll-mt-16 overflow-hidden bg-primary-soft">
      <noscript>
        <style>{`#${DETAILS_ID}{display:flex!important}`}</style>
      </noscript>

      <div className="mx-auto grid max-w-6xl gap-x-4 px-4 pt-12 sm:grid-cols-2 sm:px-8 md:pt-16 lg:grid-cols-[1.5fr_1fr] lg:gap-x-12">
        <Reveal className="flex flex-col gap-3 pb-8 sm:self-center lg:self-start">
          <h2 id="aman-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
          <p className="max-w-[38ch] text-lg leading-relaxed">{copy.body}</p>
        </Reveal>

        <div
          aria-hidden="true"
          className="relative flex flex-col items-center justify-end gap-5 self-end overflow-hidden lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:overflow-visible"
        >
          <p
            lang="id"
            className="relative z-10 rounded-2xl bg-background px-6 py-3 text-center text-lg font-semibold after:absolute after:left-1/2 after:top-full after:-mt-2 after:size-4 after:-translate-x-1/2 after:rotate-45 after:rounded-sm after:bg-background"
          >
            Hampir! Dengar sekali lagi
          </p>
          <div className="relative flex justify-center">
            <span className="absolute bottom-0 size-56 translate-y-1/4 rounded-full bg-senja-soft lg:size-96" />
            <CilOnScroll state="encourage" className="size-44 lg:size-80" />
          </div>
        </div>

        <ul className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:col-start-1">
          {copy.items.map((item, index) => (
            <li
              key={item.title}
              className="flex items-center gap-4 rounded-3xl bg-background p-5 sm:flex-col sm:items-start sm:p-6"
            >
              <span
                aria-hidden="true"
                className="flex size-20 shrink-0 items-center justify-center rounded-full bg-senja-soft sm:size-24"
              >
                {VISUALS[index]}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
                <p className="text-lg leading-relaxed">{item.line}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-6 pb-12 pt-6 sm:col-span-2 md:pb-16 lg:col-span-1 lg:col-start-1">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={DETAILS_ID}
            onClick={() => setIsOpen(!isOpen)}
            className={buttonClass('secondary', 'pill', 'gap-2 text-base focus-visible:outline-offset-4')}
          >
            {copy.more}
            <ChevronDown
              aria-hidden="true"
              className={`size-5 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>
          <div id={DETAILS_ID} className={`max-w-[60ch] flex-col gap-4 ${isOpen ? 'flex' : 'hidden'}`}>
            {copy.details.map((detail) => (
              <div key={detail.title} className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold leading-snug">{detail.title}</h3>
                <p className="text-lg leading-relaxed">{detail.body}</p>
              </div>
            ))}
            <DemoNote label={demoNote.label}>{demoNote.text}</DemoNote>
          </div>
        </div>
      </div>
    </section>
  )
}
