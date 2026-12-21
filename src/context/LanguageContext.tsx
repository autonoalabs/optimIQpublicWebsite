'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Lang } from '@/data/films';

interface LanguageContextValue {
  lang: Lang;
  isAr: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  isAr: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    const saved = window.localStorage.getItem('optimiq_lang');
    if (qLang === 'ar' || (qLang !== 'en' && saved === 'ar')) {
      setLangState('ar');
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    window.localStorage.setItem('optimiq_lang', lang);
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, isAr: lang === 'ar', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
