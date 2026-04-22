import type { ThemeMode } from '../../theme/theme'
import { HeroBackground } from './HeroBackground'

type HeroProps = {
  name: string
  role: string
  tagline: string
  ctaHref: string
  ctaLabel: string
  theme: ThemeMode
}

export function Hero({ name, role, tagline, ctaHref, ctaLabel, theme }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[100svh] items-center justify-center scroll-mt-20 px-6 py-16 sm:px-10"
    >
      <HeroBackground theme={theme} />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <p className="text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-300">
          {role}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-50">
          {name}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-200">
          {tagline}
        </p>

        <div className="mt-10 flex items-center justify-center">
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm ring-1 ring-zinc-900/10 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-50 dark:focus-visible:ring-offset-zinc-950"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}

