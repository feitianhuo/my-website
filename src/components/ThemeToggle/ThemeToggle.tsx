import type { ThemeMode } from '../../theme/theme'

type ThemeToggleProps = {
  mode: ThemeMode
  onToggle: () => void
}

export function ThemeToggle({ mode, onToggle }: ThemeToggleProps) {
  const label = mode === 'dark' ? '切换到 light mode' : '切换到 dark mode'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 backdrop-blur transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-zinc-900/60 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-zinc-900/75 dark:focus-visible:ring-zinc-50 dark:focus-visible:ring-offset-zinc-950"
    >
      <span aria-hidden="true" className="text-base leading-none">
        {mode === 'dark' ? '🌙' : '☀️'}
      </span>
      <span>{mode === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  )
}

