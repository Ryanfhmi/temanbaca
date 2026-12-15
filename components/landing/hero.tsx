import { Cil } from '@/components/temanbaca/cil'
import type { LandingCopy } from '@/lib/landing-copy'
import { LinkButton } from './link-button'
import { SunDisc } from './sun-disc'
import { WaveDivider } from './wave-divider'

type HeroProps = {
  copy: LandingCopy['hero']
}

export function Hero({ copy }: HeroProps) {
  return (
    <section className="paper-grain relative overflow-hidden bg-primary-soft">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-8 md:min-h-[34rem] md:grid-cols-2 md:gap-8 md:pt-0">
        <div className="flex flex-col items-start gap-6 self-center md:pb-16">
          <h1 className="whitespace-nowrap text-[clamp(2.125rem,10vw,3.5rem)] font-bold leading-tight md:text-[clamp(2.25rem,4.6vw,4rem)]">
            {copy.title}
          </h1>
          <p className="max-w-[34ch] text-lg leading-relaxed text-muted-foreground">{copy.subtitle}</p>
          <div className="flex flex-col items-start gap-2 pt-2">
            <LinkButton href="/app">{copy.primary}</LinkButton>
            <a
              href="#untuk-guru"
              className="inline-flex min-h-12 items-center text-base font-medium underline underline-offset-4 hover:decoration-2"
            >
              {copy.secondary}
            </a>
          </div>
        </div>
        <div className="relative flex items-end justify-center self-end pb-4">
          <SunDisc tone="action" className="w-72 md:w-84 lg:w-104" />
          <Cil once state="wave" className="relative size-60 md:size-72 lg:size-80" />
        </div>
      </div>
      <WaveDivider className="absolute inset-x-0 bottom-0" />
    </section>
  )
}
