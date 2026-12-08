import 'i18next'
import main from '../../public/locales/en/main.json'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'main'
    resources: {
      main: typeof main
    }
  }
}