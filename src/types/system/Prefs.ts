export interface Prefs {
  isDarkMode: boolean
  favoriteColor: string
}

export function createDefaultPrefs(): Prefs {
  return {
    isDarkMode: false,
    favoriteColor: 'primary',
  }
}
