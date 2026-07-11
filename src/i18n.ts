import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

export const SUPPORTED_LANGS = ['eng', 'heb'] as const
export type AppLang = (typeof SUPPORTED_LANGS)[number]

export const LANG_DIR: Record<AppLang, 'ltr' | 'rtl'> = {
  eng: 'ltr',
  heb: 'rtl',
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {},
    fallbackLng: 'eng',
    supportedLngs: [...SUPPORTED_LANGS],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'hackaton-lang',
      convertDetectedLanguage: (lng: string) => {
        if (lng.startsWith('he')) return 'heb'
        if (lng.startsWith('en')) return 'eng'
        return 'eng'
      },
    },
  })

function applyDocumentLang(lng: string) {
  const lang = (SUPPORTED_LANGS as readonly string[]).includes(lng)
    ? (lng as AppLang)
    : 'eng'
  document.documentElement.lang = lang === 'heb' ? 'he' : 'en'
  document.documentElement.dir = LANG_DIR[lang]
}

applyDocumentLang(i18n.resolvedLanguage || i18n.language || 'eng')
i18n.on('languageChanged', applyDocumentLang)

export default i18n
