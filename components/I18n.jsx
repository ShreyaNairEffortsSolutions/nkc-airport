'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/translations';

const I18nContext = createContext({ lang: 'en', t: translations.en, setLang: () => {} });

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nkc-lang');
      if (saved && translations[saved]) setLang(saved);
    } catch {}
  }, []);

  useEffect(() => {
    const t = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try { localStorage.setItem('nkc-lang', lang); } catch {}
  }, [lang]);

  const t = translations[lang] || translations.en;
  return <I18nContext.Provider value={{ lang, t, setLang }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
