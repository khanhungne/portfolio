"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  translateText,
  type Locale,
  type SiteTheme,
} from "@/lib/translations";

type PreferencesContextValue = {
  locale: Locale;
  theme: SiteTheme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: SiteTheme) => void;
  translate: (text: string) => string;
};

const PreferencesContext = createContext<PreferencesContextValue>({
  locale: "en",
  theme: "dark",
  setLocale: () => undefined,
  setTheme: () => undefined,
  translate: (text) => text,
});

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<SiteTheme>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem("site-locale");
    const storedTheme = window.localStorage.getItem("site-theme");

    const frame = window.requestAnimationFrame(() => {
      if (storedLocale === "en" || storedLocale === "vi") {
        setLocaleState(storedLocale);
      }
      if (storedTheme === "dark" || storedTheme === "light") {
        setThemeState(storedTheme);
      }
      setReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
    document.documentElement.dataset.siteTheme = theme;
    window.localStorage.setItem("site-locale", locale);
    window.localStorage.setItem("site-theme", theme);
  }, [locale, ready, theme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  const setTheme = useCallback((nextTheme: SiteTheme) => {
    setThemeState(nextTheme);
  }, []);

  const translate = useCallback(
    (text: string) => translateText(locale, text),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, theme, setLocale, setTheme, translate }),
    [locale, setLocale, setTheme, theme, translate],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

export function T({ text }: { text: string }) {
  const { translate } = usePreferences();
  return <>{translate(text)}</>;
}
