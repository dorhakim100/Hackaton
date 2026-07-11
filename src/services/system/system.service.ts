import { Prefs, createDefaultPrefs } from '../../types/system/Prefs'
import { STORE_KEYS } from '../../constants/store.constants'

export const systemService = {
  getDefaultsPrefs,
  getPrefs,
  setPrefs,
}

export function getDefaultsPrefs(): Prefs {
  return createDefaultPrefs()
}

export function getPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORE_KEYS.prefs)
    if (raw) {
      return { ...JSON.parse(raw) }
    }
  } catch {
    // fall through to defaults
  }

  const defaultPrefs = getDefaultsPrefs()
  setPrefs(defaultPrefs)
  return defaultPrefs
}

export function setPrefs(prefs: Prefs) {
  localStorage.setItem(STORE_KEYS.prefs, JSON.stringify(prefs))
}
