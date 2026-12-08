import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import  HttpBackendOptions from "i18next-http-backend"

export const LANG_LIST = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'ja', label: 'JA', name: '日本語' },
  { code: 'pl', label: 'PL', name: 'Polski' }
] as const

export type SupportedLang = (typeof LANG_LIST)[number]['code']

i18n
  .use(initReactI18next)
  .use(HttpBackendOptions)
  .use(LanguageDetector)
  .on('languageChanged', (lng) => document.documentElement.lang = lng)
  .init({
    fallbackLng: 'en',
    supportedLngs: LANG_LIST.map(lang => lang.code),
    ns: 'main',
    defaultNS: 'main',
    interpolation: { escapeValue: false },
    backend: { loadPath: '/locales/{{lng}}/main.json'}
  })