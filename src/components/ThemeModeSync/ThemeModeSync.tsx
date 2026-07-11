import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import CssBaseline from '@mui/material/CssBaseline'
import { useColorScheme } from '@mui/material/styles'

import { RootState } from '../../store/store'

/**
 * Single source of truth for dark mode:
 * - prefs.isDarkMode (Redux)
 * - html.dark-mode (SCSS / CSS variables, including MUI portals)
 * - MUI color scheme (CssVars / ThemeProvider)
 */
export function ThemeModeSync() {
  const isDarkMode = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs.isDarkMode,
  )
  const { setMode } = useColorScheme()

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', isDarkMode)
    setMode(isDarkMode ? 'dark' : 'light')
  }, [isDarkMode, setMode])

  return <CssBaseline />
}
