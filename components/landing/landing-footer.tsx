import type { LandingCopy } from '@/lib/landing-copy'

type LandingFooterProps = {
  copy: LandingCopy['footer']
}

export function LandingFooter({ copy }: LandingFooterProps) {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-base text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-lg font-semibold text-foreground">TemanBaca</p>
          <p>{copy.madeFor}</p>
          <p>{copy.team}</p>
        </div>
        <a
          href="https://github.com/Ryanfhmi/temanbaca"
          className="inline-flex min-h-12 items-center self-start underline underline-offset-4 hover:text-foreground sm:self-auto"
        >
          {copy.github}
        </a>
      </div>
    </footer>
  )
}
