import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearch } from "wouter";

export type Locale = "en" | "fr" | "ar";
type LocaleContextValue = { locale: Locale; direction: "ltr" | "rtl"; setLocale: (locale: Locale) => void };
const STORAGE_KEY = "north-atelier-locale";
const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);
export function normalizeLocale(value: string | null): Locale { return value === "ar" || value === "fr" ? value : "en"; }

export function LocaleProvider({ children, initialLocale = "en" }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, updateLocale] = useState<Locale>(initialLocale);
  const [ready, setReady] = useState(false);
  const search = useSearch();
  const direction: "ltr" | "rtl" = locale === "ar" ? "rtl" : "ltr";
  useEffect(() => {
    const queryLocale = new URLSearchParams(window.location.search).get("lang");
    try { updateLocale(normalizeLocale(queryLocale ?? localStorage.getItem(STORAGE_KEY))); }
    catch { updateLocale(normalizeLocale(queryLocale)); }
    setReady(true);
  }, []);
  useEffect(() => {
    const value = new URLSearchParams(search).get("lang");
    if (value !== null) updateLocale(normalizeLocale(value));
  }, [search]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.documentElement.dataset.locale = locale;
    if (ready) try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* Language still works without storage. */ }
  }, [direction, locale, ready]);
  const setLocale = (value: Locale) => {
    updateLocale(value);
    const url = new URL(window.location.href);
    if (value === "en") url.searchParams.set("lang", "en");
    else url.searchParams.set("lang", value);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };
  const value = useMemo(() => ({ locale, direction, setLocale }), [direction, locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
