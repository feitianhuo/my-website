import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'

type NavLink = {
  label: string
  href: string
}

type NavigationProps = {
  brand: string
}

const NAV_LINKS: NavLink[] = [
  { label: '首页', href: '#home' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
]

function useScrollState(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

function scrollToSection(id: string) {
  try {
    const el = document.getElementById(id)
    if (!el) return

    const prefersReducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
      block: 'start',
    })
  } catch {
    // 降级：任何异常都不抛出，保持页面可交互
  }
}

function handleNavClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
  e.preventDefault()
  const id = href.replace(/^#/, '')
  scrollToSection(id)
  if (window.history.pushState) {
    window.history.pushState(null, '', href)
  }
}

export function Navigation({ brand }: NavigationProps) {
  const scrolled = useScrollState()

  return (
    <header
      role="banner"
      className={[
        'fixed inset-x-0 top-0 z-30 h-16 transition-all duration-300',
        scrolled
          ? [
              'border-b border-zinc-200/60 dark:border-zinc-700/60',
              'bg-white/80 dark:bg-zinc-950/80',
              'backdrop-blur-md supports-[backdrop-filter]:bg-white/70',
              'dark:supports-[backdrop-filter]:bg-zinc-950/70',
            ].join(' ')
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav
        aria-label="主导航"
        className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-10"
      >
        <a
          href="#home"
          aria-label={`${brand} — 返回首页`}
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-base font-semibold tracking-tight text-zinc-950 transition hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:text-zinc-50 dark:hover:text-indigo-400 dark:focus-visible:ring-offset-zinc-950"
        >
          {brand}
        </a>

        <ul
          role="list"
          className="flex items-center gap-1 sm:gap-2"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-offset-zinc-950"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
