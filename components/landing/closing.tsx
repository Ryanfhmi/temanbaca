import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { LinkButton } from './link-button'
import { Reveal } from './reveal'

type ClosingProps = {
  copy: LandingCopy['closing']
}

export function Closing({ copy }: ClosingProps) {
  return (
    <section aria-labelledby="closing-heading" className="overflow-hidden bg-primary-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 pt-12 sm:px-8 md:pt-16">
        <Reveal className="relative z-10 flex flex-col items-center gap-3 text-center">
          <h2 id="closing-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
            {copy.title}
          </h2>
          <p className="max-w-[38ch] text-balance text-lg leading-relaxed">{copy.body}</p>
          <div className="pt-3">
            <LinkButton href="/app">{copy.button}</LinkButton>
          </div>
        </Reveal>
        <div className="relative flex justify-center">
          <span
            aria-hidden="true"
            className="absolute bottom-0 size-72 translate-y-1/4 rounded-full bg-primary md:size-96"
          />
          <CilOnScroll state="cheer" className="size-60 md:size-72" />
        </div>
      </div>
    </section>
  )
}
