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
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href="/" className="flex items-center gap-2 text-lg font-semibold focus-visible:outline-offset-4">
          <span aria-hidden="true" className="size-4 rounded-full bg-primary" />
          TemanBaca
        </a>

        <nav aria-label="Utama" className="hidden items-center gap-8 text-base font-medium md:flex">
          <a href="#cara-kerja" className="underline-offset-4 hover:underline">
            {copy.how}
          </a>
          <a href="#untuk-guru" className="underline-offset-4 hover:underline">
            {copy.guardians}
          </a>
          <a href="#privasi" className="underline-offset-4 hover:underline">
            {copy.privacy}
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
                  className={`min-h-10 min-w-11 rounded-full px-4 text-base font-semibold transition focus-visible:outline-offset-4 ${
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
              {copy.tryNow}
            </LinkButton>
          </div>
        </div>
      </div>
    </header>
  )
}
