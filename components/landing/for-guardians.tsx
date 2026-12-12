import type { LandingCopy } from '@/lib/landing-copy'
import { Reveal } from './reveal'

type ForGuardiansProps = {
  copy: LandingCopy['guardians']
}

export function ForGuardians({ copy }: ForGuardiansProps) {
  const audiences = [copy.teacher, copy.parent]

  return (
    <section id="untuk-guru" aria-labelledby="guardians-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-8">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <h2 id="guardians-heading" className="text-2xl font-semibold">
            {copy.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{copy.intro}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {audiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 0.06} className="h-full">
              <section
                aria-label={audience.title}
                className="flex h-full flex-col gap-4 rounded-3xl bg-card p-6 shadow-soft"
              >
                <h3 className="text-2xl font-semibold">{audience.title}</h3>
                <ul className="flex flex-col gap-4">
                  {audience.points.map((point) => (
                    <li key={point} className="flex gap-4 text-lg leading-relaxed">
                      <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center">
                        <span className="size-2 rounded-full bg-primary" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="rounded-2xl border border-border bg-background p-6 text-lg leading-relaxed">{copy.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
