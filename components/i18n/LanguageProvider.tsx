'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Language } from './translations';

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  copy: typeof translations.ja | typeof translations.en;
} | null>(null);

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const primary = navigator.language?.split('-')[0].toLowerCase();
    setLanguage(primary === 'ja' ? 'ja' : 'en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, copy: translations[language] }}>
      <title>{translations[language].title}</title>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires LanguageProvider');
  return context;
}
