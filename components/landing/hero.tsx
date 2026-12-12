'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Cil, type CilState } from '@/components/temanbaca/cil'
import type { LandingCopy } from '@/lib/landing-copy'
import { LinkButton } from './link-button'
import { PhoneMockup } from './phone-mockup'
import { WaveDivider } from './wave-divider'

type HeroProps = {
  copy: LandingCopy['hero']
}

function BlobField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-24 top-8 size-80 rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-primary/40"
        animate={{ x: [0, 24, -12, 0], y: [0, -18, 10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-20 bottom-16 size-64 rounded-[58%_42%_55%_45%/44%_56%_44%_56%] bg-leaf/35"
        animate={{ x: [0, -20, 14, 0], y: [0, 16, -10, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export function Hero({ copy }: HeroProps) {
  const [cilState, setCilState] = useState<CilState>('idle')

  return (
    <section className="paper-grain relative overflow-hidden bg-linear-to-b from-background to-primary/25 pb-12">
      <BlobField />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-8 md:grid-cols-2 md:py-24">
        <div className="flex flex-col items-start gap-8">
          <h1 className="text-balance text-[2.5rem] font-semibold leading-[3rem]">{copy.title}</h1>
          <p className="max-w-[36ch] text-lg leading-relaxed text-muted-foreground">{copy.subtitle}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <LinkButton href="/app">{copy.primary}</LinkButton>
            <LinkButton href="#cara-kerja" variant="secondary">
              {copy.secondary}
            </LinkButton>
          </div>
        </div>
        <div className="flex items-end justify-center gap-4 md:justify-end">
          <PhoneMockup onPhaseChange={setCilState} />
          <Cil state={cilState} facing="left" size={112} className="mb-6 shrink-0 md:size-32" />
        </div>
      </div>
      <WaveDivider className="absolute inset-x-0 bottom-0" />
    </section>
  )
}
