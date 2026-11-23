import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '../types/app.ts';
import { TRANSLATIONS, type UIStrings } from '../i18n/translations.ts';

type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: UIStrings;
}

const AppContext = createContext<AppContextValue | null>(null);

interface AppProviderProps {
  children: React.ReactNode;
  initialLang?: Language;
}

export function AppProvider({ children, initialLang = 'pt-BR' }: AppProviderProps) {
  // Always start with initialLang ('pt-BR') during SSR and initial hydration pass
  // to avoid hydration mismatches, then sync URL query / localStorage on mount.
  const [lang, setLangState] = useState<Language>(initialLang);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get('lang');
      if (paramLang === 'pt-BR' || paramLang === 'es' || paramLang === 'en') {
        setLangState(paramLang);
      } else {
        const storedLang = localStorage.getItem('apkverde_lang');
        if (storedLang === 'pt-BR' || storedLang === 'es' || storedLang === 'en') {
          setLangState(storedLang);
        }
      }

      if (document.documentElement.classList.contains('dark')) {
        setTheme('dark');
      } else {
        const storedTheme = localStorage.getItem('apkverde_theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
          setTheme(storedTheme);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      localStorage.setItem('apkverde_lang', nextLang);
    } catch {
      // Ignore storage access restrictions
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('apkverde_theme', next);
      } catch {
        // Ignore storage access restrictions
      }
      return next;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
