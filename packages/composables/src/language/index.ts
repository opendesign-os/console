import type { Language } from '@console/i18n'
import { languages } from '@console/i18n'
import { useStorage } from '@vueuse/core'
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'

export function useLanguage() {
  const { locale } = useI18n({ useScope: 'global' })
  const language = useStorage<Language>('console.language', 'zh-CN', undefined, { writeDefaults: false })
  watchEffect(() => {
    locale.value = language.value
    if (typeof document !== 'undefined')
      document.documentElement.lang = language.value
  })
  return { language, languages }
}
