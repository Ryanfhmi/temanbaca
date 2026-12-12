import type { LandingCopy } from '@/lib/landing-copy'
import { LinkButton } from './link-button'
import { Reveal } from './reveal'

type CtaBandProps = {
  copy: LandingCopy['cta']
}

export function CtaBand({ copy }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Reveal className="flex max-w-xl flex-col gap-4">
          <h2 id="cta-heading" className="text-[2.5rem] font-semibold leading-[3rem]">
            {copy.title}
          </h2>
          <p className="text-lg leading-relaxed">{copy.body}</p>
        </Reveal>
        <Reveal>
          <LinkButton href="/app" variant="ink">
            {copy.button}
          </LinkButton>
        </Reveal>
      </div>
    </section>
  )
}
