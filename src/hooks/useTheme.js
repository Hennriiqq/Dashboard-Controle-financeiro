import { useEffect, useState } from 'react'

const STORAGE_KEY = 'dashboard-controle-financeiro:theme:v1'

function getSystemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'
  } catch {
    return 'dark'
  }
}

function getInitialTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Ignora falhas de leitura do armazenamento.
  }

  return getSystemTheme()
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDark ? '#0a0616' : '#ebe0fd')

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignora falhas de armazenamento.
    }
  }, [theme])

  const toggleTheme = () =>
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return { theme, setTheme, toggleTheme }
}
