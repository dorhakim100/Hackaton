import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import CssBaseline from '@mui/material/CssBaseline'
import { useColorScheme } from '@mui/material/styles'

import { RootState } from '../../store/store'

const FALLBACK_TRANSITION_MS = 400

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> }
}

/**
 * Single source of truth for dark mode:
 * - prefs.isDarkMode (Redux + localStorage via systemService)
 * - html.dark-mode (SCSS / CSS variables, including MUI portals)
 * - MUI color scheme (ThemeProvider)
 *
 * Animation strategy (fast):
 * 1. Prefer View Transitions API — one composited cross-fade, no per-node CSS
 * 2. Fallback: animate registered CSS vars on `html` only (@property), not `*`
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

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const apply = () => {
      root.classList.toggle('dark-mode', isDarkMode)
      root.style.colorScheme = isDarkMode ? 'dark' : 'light'
      setMode(isDarkMode ? 'dark' : 'light')
    }

    if (skipAnimation || prefersReducedMotion) {
      apply()
      return
    }

    const doc = document as ViewTransitionDocument
    if (typeof doc.startViewTransition === 'function') {
      const transition = doc.startViewTransition(apply)
      return () => {
        void transition.finished.catch(() => undefined)
      }
    }

    // Fallback browsers: interpolate CSS variables on html only
    root.classList.add('theme-transition')
    apply()
    const timeoutId = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, FALLBACK_TRANSITION_MS)

    return () => {
      window.clearTimeout(timeoutId)
      root.classList.remove('theme-transition')
    }
  }, [isDarkMode, setMode])

  return <CssBaseline />
}
