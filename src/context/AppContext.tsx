import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { langFromPath, localizePath, stripLangPrefix } from '../utils/lang.ts';
import type { Language } from '../types/app.ts';
import {
  COMMON_TRANSLATIONS,
  getCommonTranslation,
  getTranslations,
  type CommonTranslations,
  type UIStrings,
} from '../data/translations.ts';

type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: UIStrings;
  common: CommonTranslations;
  getTranslationsFor: (targetLang: Language) => UIStrings;
  translate: (key: keyof CommonTranslations, overrideLang?: Language) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

interface AppProviderProps {
  children: React.ReactNode;
  initialLang?: Language;
}

export function AppProvider({ children }: AppProviderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  // The URL is the single source of truth for language: /es/... = Spanish, everything else = pt-BR.
  const lang: Language = langFromPath(location.pathname);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    try {
      if (document.documentElement.classList.contains('dark')) {
        setTheme('dark');
      } else {
        const storedTheme = localStorage.getItem('myapk4u_theme');
        if (storedTheme === 'dark' || storedTheme === 'light') setTheme(storedTheme);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLang = (nextLang: Language) => {
    const base = stripLangPrefix(location.pathname);
    navigate(localizePath(`${base}${location.search}${location.hash}`, nextLang));
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('myapk4u_theme', next);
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

  const contextValue = useMemo<AppContextValue>(() => {
    const activeTranslations = getTranslations(lang);
    const activeCommon = COMMON_TRANSLATIONS[lang] ?? COMMON_TRANSLATIONS['pt-BR'];
    return {
      lang,
      setLang,
      theme,
      toggleTheme,
      t: activeTranslations,
      common: activeCommon,
      getTranslationsFor: getTranslations,
      translate: (key: keyof CommonTranslations, overrideLang?: Language) =>
        getCommonTranslation(key, overrideLang ?? lang),
    };
  }, [lang, theme]);

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}

export function useTranslations() {
  const { lang, setLang, t, common, getTranslationsFor, translate } = useAppContext();
  return { lang, setLang, t, common, getTranslationsFor, translate };
}
