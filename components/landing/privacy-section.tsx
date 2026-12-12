import { ShieldCheck } from 'lucide-react'
import type { LandingCopy } from '@/lib/landing-copy'
import { Reveal } from './reveal'

type PrivacySectionProps = {
  copy: LandingCopy['privacy']
}

export function PrivacySection({ copy }: PrivacySectionProps) {
  return (
    <section
      id="privasi"
      aria-labelledby="privacy-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-8"
    >
      <Reveal className="flex max-w-2xl flex-col gap-4 rounded-3xl bg-card p-8 shadow-soft">
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-leaf">
          <ShieldCheck className="size-6" />
        </span>
        <h2 id="privacy-heading" className="text-2xl font-semibold">
          {copy.title}
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground">{copy.body}</p>
      </Reveal>
    </section>
  )
}
