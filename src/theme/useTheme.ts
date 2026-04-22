import { useEffect, useMemo, useState } from 'react'
import { applyTheme, getSystemTheme, readStoredTheme, writeStoredTheme } from './theme'
import type { ThemeMode } from './theme'

type ThemeSource = 'stored' | 'system'

export function useTheme() {
  const initial = useMemo(() => {
    const stored = readStoredTheme()
    if (stored) return { mode: stored, source: 'stored' as const }
    return { mode: getSystemTheme(), source: 'system' as const }
  }, [])

  const [mode, setMode] = useState<ThemeMode>(initial.mode)
  const [source, setSource] = useState<ThemeSource>(initial.source)

  useEffect(() => {
    applyTheme(mode)
    if (source === 'stored') writeStoredTheme(mode)
  }, [mode, source])

  useEffect(() => {
    if (source !== 'system') return
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setMode(mql.matches ? 'dark' : 'light')
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [source])

  function toggle() {
    setSource('stored')
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return { mode, source, toggle }
}

