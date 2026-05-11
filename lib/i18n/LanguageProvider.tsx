"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { LOCALES, type Locale, tr } from "./dictionaries";

interface LanguageCtx {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageCtx | null>(null);

const STORAGE_KEY = "mi-ny.locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  // Read persisted choice on mount (client-only).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && LOCALES.some((l) => l.code === saved)) {
        setLocaleState(saved);
      }
    } catch {
      /* localStorage may be unavailable — fall through to default */
    }
  }, []);

  // Sync <html lang> and direction with the current locale.
  useEffect(() => {
    const cfg = LOCALES.find((l) => l.code === locale);
    if (!cfg) return;
    document.documentElement.setAttribute("lang", cfg.code);
    document.documentElement.setAttribute("dir", cfg.dir);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LanguageCtx>(() => {
    const dir =
      LOCALES.find((l) => l.code === locale)?.dir ?? "ltr";
    return {
      locale,
      dir,
      setLocale,
      t: (key: string) => tr(locale, key),
    };
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Safe fallback if used outside provider (e.g. test rendering)
    return {
      locale: "en" as Locale,
      dir: "ltr" as const,
      setLocale: () => {},
      t: (k: string) => tr("en", k),
    };
  }
  return ctx;
}
