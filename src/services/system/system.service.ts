import { Prefs, createDefaultPrefs } from '../../types/system/Prefs'

export const systemService = {
  getDefaultsPrefs,
}

export function getDefaultsPrefs(): Prefs {
  return createDefaultPrefs()
}
