import type { Lang, LandingCopy } from '@/lib/landing-copy'
import { LinkButton } from './link-button'

type LandingHeaderProps = {
  copy: LandingCopy['nav']
  lang: Lang
  onLanguageChange: (lang: Lang) => void
}

const LANGUAGES: { value: Lang; label: string }[] = [
  { value: 'id', label: 'ID' },
  { value: 'en', label: 'EN' },
]

export function LandingHeader({ copy, lang, onLanguageChange }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href="/" className="flex min-h-12 items-center gap-2 text-lg font-semibold focus-visible:outline-offset-4">
          <span aria-hidden="true" className="size-4 rounded-full bg-primary" />
          TemanBaca
        </a>

        <nav aria-label="Utama" className="hidden items-center gap-6 whitespace-nowrap text-base font-medium lg:flex xl:gap-8">
          <a href="#cara-kerja" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
            {copy.how}
          </a>
          <a href="#aman" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
            {copy.safe}
          </a>
          <a href="#untuk-guru" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
            {copy.guardians}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div role="group" aria-label={copy.language} className="flex rounded-full bg-secondary p-1">
            {LANGUAGES.map((option) => {
              const isSelected = option.value === lang
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onLanguageChange(option.value)}
                  className={`min-h-12 min-w-12 rounded-full px-4 text-base font-semibold transition focus-visible:outline-offset-4 ${
                    isSelected ? 'bg-card text-foreground shadow-soft' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          <div className="hidden sm:block">
            <LinkButton href="/app" variant="secondary" size="sm">
              {copy.start}
            </LinkButton>
          </div>
        </div>
      </div>
    </header>
  )
}
