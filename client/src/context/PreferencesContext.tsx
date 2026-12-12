import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Lang = 'bn' | 'en';
export type Theme = 'light' | 'dark';

interface PreferencesContextValue {
  lang: Lang;
  theme: Theme;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (bn: string, en: string) => string;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  lang: 'bn',
  theme: 'light',
  setLang: () => {},
  toggleLang: () => {},
  setTheme: () => {},
  toggleTheme: () => {},
  t: (bn) => bn,
});

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('rabbit_lang');
    return saved === 'en' || saved === 'bn' ? saved : 'bn';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('rabbit_theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  });

  useEffect(() => {
    localStorage.setItem('rabbit_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('rabbit_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'bn' ? 'en' : 'bn')), []);
  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(() => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light')), []);

  const t = useCallback((bn: string, en: string) => (lang === 'bn' ? bn : en), [lang]);

  return (
    <PreferencesContext.Provider value={{ lang, theme, setLang, toggleLang, setTheme, toggleTheme, t }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
