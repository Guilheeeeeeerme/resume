import { useCallback, useEffect, useState } from 'react'
import type { Lang } from '../types/resume'

const STORAGE_KEY = 'resume-lang'

function isLang(value: string | null): value is Lang {
  return value === 'en' || value === 'pt'
}

function readQueryLang(): Lang | null {
  const value = new URLSearchParams(window.location.search).get('lang')
  return isLang(value) ? value : null
}

function readStoredLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLang(stored) ? stored : null
  } catch {
    return null
  }
}

/** Resolution order: ?lang= (valid values only) > localStorage > 'en'. */
function resolveLang(): Lang {
  return readQueryLang() ?? readStoredLang() ?? 'en'
}

function syncUrl(lang: Lang) {
  const url = new URL(window.location.href)
  url.searchParams.set('lang', lang)
  window.history.replaceState(null, '', url.toString())
}

export function useLang() {
  const [lang, setLangState] = useState<Lang>(() =>
    typeof window === 'undefined' ? 'en' : resolveLang(),
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    syncUrl(next)
  }, [])

  return { lang, setLang }
}
