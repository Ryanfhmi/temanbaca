import type { LandingCopy } from '@/lib/landing-copy'
import { CountUp } from './count-up'
import { Reveal } from './reveal'

type StatsStripProps = {
  copy: LandingCopy['stats']
}

export function StatsStrip({ copy }: StatsStripProps) {
  return (
    <section aria-label={copy.label} className="border-y border-border bg-card">
      <ul className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-3 sm:px-8">
        {copy.items.map((item, index) => (
          <li key={item.caption}>
            <Reveal delay={index * 0.06} className="flex flex-col gap-2">
              <p className="text-[2.5rem] font-semibold leading-[3rem]">
                <CountUp to={item.value} suffix={item.suffix} />
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">{item.caption}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
