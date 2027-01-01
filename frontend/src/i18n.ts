import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar.json'
import en from './locales/en.json'

export type SupportedLanguage = 'en' | 'ar'

const STORAGE_KEY = 'gumchain-language'

function getSavedLanguage(): SupportedLanguage {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'ar' ? 'ar' : 'en'
}

export function applyDocumentLanguage(lang: SupportedLanguage) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
}

const initialLanguage = getSavedLanguage()

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

applyDocumentLanguage(initialLanguage)

i18n.on('languageChanged', (lng) => {
  const lang: SupportedLanguage = lng.startsWith('ar') ? 'ar' : 'en'
  localStorage.setItem(STORAGE_KEY, lang)
  applyDocumentLanguage(lang)
})

export default i18n
