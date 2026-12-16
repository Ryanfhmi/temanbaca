import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { Reveal } from './reveal'

type SafeForChildrenProps = {
  copy: LandingCopy['safe']
}

/** Cil stands on the edge of the brown band below and says what a child hears instead of "wrong". */
export function SafeForChildren({ copy }: SafeForChildrenProps) {
  return (
    <section id="aman" aria-labelledby="aman-heading" className="scroll-mt-16 overflow-hidden bg-primary-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 sm:px-8 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pt-16">
        <Reveal className="flex flex-col gap-8 md:pb-16">
          <div className="flex flex-col gap-3">
            <h2 id="aman-heading" className="text-balance text-3xl font-bold leading-tight md:text-display">
              {copy.title}
            </h2>
            <p className="max-w-[38ch] text-lg leading-relaxed">{copy.body}</p>
          </div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {copy.items.map((item) => (
              <li key={item.title} className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
                <p className="text-lg leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div aria-hidden="true" className="relative flex flex-col items-center justify-end gap-5">
          <p
            lang="id"
            className="relative z-10 rounded-2xl bg-background px-6 py-3 text-lg font-semibold after:absolute after:left-1/2 after:top-full after:-mt-2 after:size-4 after:-translate-x-1/2 after:rotate-45 after:rounded-sm after:bg-background"
          >
            Hampir! Dengar sekali lagi
          </p>
          <div className="relative flex justify-center">
            <span className="absolute bottom-0 size-72 translate-y-1/4 rounded-full bg-senja-soft md:size-96" />
            <CilOnScroll state="encourage" className="size-60 md:size-80" />
          </div>
        </div>
      </div>
    </section>
  )
}
