import type { LandingCopy } from '@/lib/landing-copy'
import { CilOnScroll } from './cil-on-scroll'
import { SplitSection } from './split-section'
import { SunDisc } from './sun-disc'

type SafeForChildrenProps = {
  copy: LandingCopy['safe']
}

export function SafeForChildren({ copy }: SafeForChildrenProps) {
  return (
    <SplitSection
      id="aman"
      title={copy.title}
      body={copy.body}
      pictureSide="right"
      className="bg-primary-soft"
      picture={
        <div
          aria-hidden="true"
          className="relative mx-auto flex w-full max-w-md md:max-w-none flex-col items-center gap-4 overflow-hidden rounded-3xl bg-background pt-8"
        >
          <p lang="id" className="relative rounded-2xl bg-primary-soft px-6 py-3 text-lg font-semibold">
            Hampir! Dengar sekali lagi
          </p>
          <SunDisc className="w-64" />
          <CilOnScroll state="encourage" className="size-56" />
        </div>
      }
    >
      <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {copy.items.map((item) => (
          <li key={item.title} className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold leading-snug">{item.title}</h3>
            <p className="max-w-[42ch] text-lg leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </SplitSection>
  )
}
