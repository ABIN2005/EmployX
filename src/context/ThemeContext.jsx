import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../utils/storage'

const ThemeContext = createContext(null)

function getSystemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/** @param {'light' | 'dark' | 'system'} theme */
function resolveTheme(theme) {
  if (theme === 'system') return getSystemDark() ? 'dark' : 'light'
  return theme
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => loadJSON('theme', 'system'))
  const [resolved, setResolved] = useState(() =>
    typeof window !== 'undefined' ? resolveTheme(loadJSON('theme', 'system')) : 'light'
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const eff = resolveTheme(theme)
      setResolved(eff)
      document.documentElement.classList.toggle('dark', eff === 'dark')
      saveJSON('theme', theme)
    }
    apply()
    const onSys = () => {
      if (theme === 'system') apply()
    }
    mq.addEventListener('change', onSys)
    return () => mq.removeEventListener('change', onSys)
  }, [theme])

  const setTheme = (t) => setThemeState(t)

  const value = useMemo(
    () => ({
      theme,
      resolved,
      setTheme,
    }),
    [theme, resolved]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
