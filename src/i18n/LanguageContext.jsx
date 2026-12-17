import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, detectLanguage, numberLocale, translate, translateCount, translateOr } from './locales';

const STORAGE_KEY = 'r2c-lang';
const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k, v) => translate('en', k, v),
  tOr: (k, fallback, v) => translateOr('en', k, fallback, v),
  tn: (base, n, v) => translateCount('en', base, n, v),
  locale: numberLocale('en'),
});

function initialLanguage() {
  try {
    return detectLanguage(window.localStorage.getItem(STORAGE_KEY), window.navigator.language);
  } catch {
    return 'en'; // SSR prerender / storage blocked
  }
}

export function LanguageProvider({ children, initialLang }) {
  const [lang, setLangState] = useState(() => initialLang || initialLanguage());
  const setLang = useCallback((next) => {
    setLangState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    try { document.documentElement.lang = LANGUAGES.find((l) => l.code === lang)?.htmlLang || lang; } catch { /* SSR */ }
  }, [lang]);
  const value = useMemo(() => ({
    lang,
    setLang,
    t: (key, vars) => translate(lang, key, vars),
    // tOr: catalogue-data values (difficulty, level) with a raw fallback.
    tOr: (key, fallback, vars) => translateOr(lang, key, fallback, vars),
    // tn: count-aware strings ('<base>.one' / '<base>.other').
    tn: (base, n, vars) => translateCount(lang, base, n, vars),
    locale: numberLocale(lang),
  }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** EN | FR | ES segmented switcher (core UI + SOC/mission speech follow it). */
export function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t('nav.language')} className={`flex items-center gap-0.5 rounded-full border border-slate-200 bg-white p-0.5 ${className}`}>
      {LANGUAGES.map(({ code, label, short }) => (
        <button
          key={code}
          type="button"
          aria-label={label}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-9 min-w-9 touch-manipulation rounded-full px-2 text-caption font-bold transition-colors ${lang === code ? 'bg-slate-900 text-white' : 'text-ink-2 hover:bg-black/[0.04]'}`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}
