'use client'

import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import type { DemoSentence } from '@/lib/api'
import { LANDING_COPY, type Lang } from '@/lib/landing-copy'
import { Closing } from './closing'
import { ForGuardians } from './for-guardians'
import { Hero } from './hero'
import { HowItWorks } from './how-it-works'
import { LandingFooter } from './landing-footer'
import { LandingHeader } from './landing-header'
import { MiniDemo } from './mini-demo'
import { SafeForChildren } from './safe-for-children'

type LandingPageProps = {
  demoSentence: DemoSentence
}

export function LandingPage({ demoSentence }: LandingPageProps) {
  const [lang, setLang] = useState<Lang>('id')
  const calm = useCalmMotion()
  const copy = LANDING_COPY[lang]

  return (
    <MotionConfig reducedMotion={calm ? 'always' : 'never'}>
      <div lang={lang} className="min-h-dvh bg-background text-foreground">
        <LandingHeader copy={copy.nav} lang={lang} onLanguageChange={setLang} />
        <main>
          <Hero copy={copy.hero} />
          <MiniDemo copy={copy.demo} sentence={demoSentence} />
          <HowItWorks copy={copy.how} sentence={demoSentence} />
          <SafeForChildren copy={copy.safe} demoNote={{ label: copy.how.demoLabel, text: copy.how.demoNote }} />
          <ForGuardians copy={copy.guardians} stats={copy.stats} />
          <Closing copy={copy.closing} />
        </main>
        <LandingFooter copy={copy.footer} />
      </div>
    </MotionConfig>
  )
}
