export type ThemeMode = 'light' | 'dark'

export function getSystemTheme(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark')
}

export function readStoredTheme(): ThemeMode | null {
  try {
    const raw = localStorage.getItem('theme')
    if (raw === 'light' || raw === 'dark') return raw
    return null
  } catch {
    return null
  }
}

export function writeStoredTheme(mode: ThemeMode) {
  try {
    localStorage.setItem('theme', mode)
  } catch {
    // ignore storage errors
  }
}

