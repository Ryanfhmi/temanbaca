'use client'

import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { LANDING_COPY, type Lang } from '@/lib/landing-copy'
import { CtaBand } from './cta-band'
import { ForGuardians } from './for-guardians'
import { Hero } from './hero'
import { HowItWorks } from './how-it-works'
import { LandingFooter } from './landing-footer'
import { LandingHeader } from './landing-header'
import { PrivacySection } from './privacy-section'
import { StatsStrip } from './stats-strip'

export function LandingPage() {
  const [lang, setLang] = useState<Lang>('id')
  const calm = useCalmMotion()
  const copy = LANDING_COPY[lang]

  return (
    <MotionConfig reducedMotion={calm ? 'always' : 'never'}>
      <div lang={lang} className="min-h-dvh bg-background text-foreground">
        <LandingHeader copy={copy.nav} lang={lang} onLanguageChange={setLang} />
        <main>
          <Hero copy={copy.hero} />
          <StatsStrip copy={copy.stats} />
          <HowItWorks copy={copy.how} />
          <ForGuardians copy={copy.guardians} />
          <PrivacySection copy={copy.privacy} />
          <CtaBand copy={copy.cta} />
        </main>
        <LandingFooter copy={copy.footer} />
      </div>
    </MotionConfig>
  )
}
