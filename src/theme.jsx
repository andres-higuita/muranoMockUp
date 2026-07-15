import { useEffect, useState, useCallback } from 'react'
import { ThemeCtx } from './theme-context'

const KEY = 'murano-theme'

/** Lee el tema ya resuelto por el script inline de index.html. */
function current() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Sigue al sistema solo mientras el usuario no haya elegido explícitamente.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = e => {
      let stored = null
      try {
        stored = localStorage.getItem(KEY)
      } catch { /* ignorado */ }
      if (!stored) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Solo se persiste ante una elección explícita: si se guardara al montar,
  // el tablero dejaría de seguir la preferencia del sistema desde el primer render.
  const toggle = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(KEY, next)
      } catch {
        // Modo privado o storage bloqueado: el tema sigue funcionando en la sesión.
      }
      return next
    })
  }, [])

  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>
}
