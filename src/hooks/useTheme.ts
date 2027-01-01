import { useState } from 'react'
import { save } from '../lib/storage'

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const theme = localStorage.getItem('taskflow.theme')
      if (theme) return theme === 'dark'
    } catch { /* Use the system preference. */ }
    return matchMedia('(prefers-color-scheme: dark)').matches
  })
  function toggle() {
    save('taskflow.theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }
  return { dark, toggle }
}
