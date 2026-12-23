'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { LOCALES, LocaleDictionary, SupportedLocale } from '@/lib/i18n';
import { trackAnalyticsEvent } from './ConsentAnalytics';

interface LanguageContextValue {
  locale: SupportedLocale;
  dict: LocaleDictionary;
  setLocale: (next: SupportedLocale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  dict: LOCALES.en,
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>('en');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang') as SupportedLocale | null;
    const saved = window.localStorage.getItem('hybo_locale') as SupportedLocale | null;
    const initial = urlLang && LOCALES[urlLang] ? urlLang : saved && LOCALES[saved] ? saved : 'en';
    setLocaleState(initial);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const current = LOCALES[locale] || LOCALES.en;
    document.documentElement.lang = current.code;
    document.documentElement.dir = current.dir;
  }, [locale]);

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('hybo_locale', next);
      trackAnalyticsEvent('language_switched', { locale: next, dir: LOCALES[next].dir });
    }
  };

  return (
    <LanguageContext.Provider value={{ locale, dict: LOCALES[locale] || LOCALES.en, setLocale }}>
      <div dir={(LOCALES[locale] || LOCALES.en).dir}>{children}</div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const options: SupportedLocale[] = ['en', 'fr', 'pt', 'ar'];

  return (
    <div className="inline-flex items-center rounded-lg border border-border/50 bg-muted/40 p-0.5" role="group" aria-label="Language selector">
      {options.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`px-2 py-1 text-xs font-bold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
              active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {LOCALES[code].label}
          </button>
        );
      })}
    </div>
  );
}
