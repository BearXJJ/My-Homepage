import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { translations } from '@/data/translations'

export const useLanguageStore = defineStore('language', () => {
  const savedLocale = localStorage.getItem('languageClass')
  const locale = ref(translations[savedLocale] ? savedLocale : 'EN')
  const text = computed(() => translations[locale.value])

  // 更新当前语言并保存用户选择。
  function setLocale(value) {
    if (!translations[value]) return

    locale.value = value
    localStorage.setItem('languageClass', value)
  }

  // 在中英文之间切换。
  function toggleLocale() {
    setLocale(locale.value === 'EN' ? 'CN' : 'EN')
  }

  return {
    locale,
    text,
    toggleLocale,
  }
})
