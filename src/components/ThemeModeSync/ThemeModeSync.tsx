import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import CssBaseline from '@mui/material/CssBaseline'
import { useColorScheme } from '@mui/material/styles'

import { RootState } from '../../store/store'

const TRANSITION_MS = 420

/**
 * Single source of truth for dark mode:
 * - prefs.isDarkMode (Redux + localStorage via systemService)
 * - html.dark-mode (SCSS / CSS variables, including MUI portals)
 * - MUI color scheme (ThemeProvider)
 *
 * Adds a short `theme-transition` class so color swaps animate smoothly.
 */
export function ThemeModeSync() {
  const isDarkMode = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs.isDarkMode,
  )
  const { setMode } = useColorScheme()
  const isFirstSync = useRef(true)

  useEffect(() => {
    const root = document.documentElement
    const skipAnimation = isFirstSync.current
    isFirstSync.current = false

    if (!skipAnimation) {
      root.classList.add('theme-transition')
    }

    root.classList.toggle('dark-mode', isDarkMode)
    root.style.colorScheme = isDarkMode ? 'dark' : 'light'
    setMode(isDarkMode ? 'dark' : 'light')

    if (skipAnimation) return

    const timeoutId = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, TRANSITION_MS)

    return () => {
      window.clearTimeout(timeoutId)
      root.classList.remove('theme-transition')
    }
  }, [isDarkMode, setMode])

  return <CssBaseline />
}
