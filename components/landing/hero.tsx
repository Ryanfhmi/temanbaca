import type { LandingCopy } from '@/lib/landing-copy'
import { HeroScene } from './hero-scene'
import { HillEdge } from './hill-edge'
import { LinkButton } from './link-button'

type HeroProps = {
  copy: LandingCopy['hero']
}

/** A marker stroke behind the lower half of the word. */
function MarkerHighlight({ children }: { children: string }) {
  return (
    <span className="relative isolate inline-block">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 24"
        preserveAspectRatio="none"
        className="absolute -left-[0.12em] bottom-[0.06em] -z-10 h-[0.5em] w-[calc(100%+0.24em)] fill-primary"
      >
        <path d="M3 5 C28 1 66 4 97 2 C100 8 98 15 99 20 C70 23 32 20 2 23 C0 17 2 11 3 5 Z" />
      </svg>
      {children}
    </span>
  )
}

export function Hero({ copy }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary-soft">
      <HillEdge className="absolute inset-x-0 bottom-0 z-10 h-24 fill-senja-soft md:h-36" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-4 pb-8 pt-10 sm:px-8 md:grid-cols-[1.05fr_1fr] md:gap-6 md:pb-10 md:pt-14">
        <div className="relative z-20 flex flex-col items-start gap-5 md:self-center md:pb-24">
          <h1 className="whitespace-nowrap text-[clamp(2.125rem,10vw,3.5rem)] font-bold leading-tight md:text-[clamp(2.25rem,4.6vw,4rem)]">
            {copy.title} <MarkerHighlight>{copy.highlight}</MarkerHighlight>
          </h1>
          <p className="max-w-[34ch] text-lg leading-relaxed">{copy.subtitle}</p>
          <div className="flex flex-col items-start gap-2 pt-1">
            <LinkButton href="/app">{copy.primary}</LinkButton>
            <a
              href="#untuk-guru"
              className="inline-flex min-h-12 items-center text-base font-medium underline underline-offset-4 hover:decoration-2"
            >
              {copy.secondary}
            </a>
          </div>
        </div>
        <HeroScene copy={copy} />
      </div>
    </section>
  )
}
