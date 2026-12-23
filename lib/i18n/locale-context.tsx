"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { en, type Dictionary } from "./dict-en";
import { getStringAtPath, translateDeep, type Strings, type Tx } from "./translate";
import type { Locale } from "./types";

type LocaleContextValue = {
  locale: Locale;
  dict: Dictionary;
  t: (path: string) => string;
  /** Translates a piece of English copy. */
  tx: Tx;
  localePath: (path: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ locale, strings, children }: { locale: Locale; strings?: Strings; children: ReactNode }) {
  const value = useMemo<LocaleContextValue>(() => {
    const tx: Tx = (text) => strings?.[text] ?? text;
    const dict = strings ? translateDeep(en, tx) : en;
    return {
      locale,
      dict,
      tx,
      t: (path) => getStringAtPath(dict, path) ?? path,
      localePath: (path) => (path === "" || path === "/" ? `/${locale}` : `/${locale}${path.startsWith("/") ? path : `/${path}`}`),
    };
  }, [locale, strings]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocaleContext must be used within LocaleProvider");
  }
  return ctx;
}

/** Safe for components that may render outside provider (returns null). */
export function useOptionalLocaleContext() {
  return useContext(LocaleContext);
}

/** Translated text inside a component that also renders on the server. Anything but a string passes through. */
export function T({ children }: { children: ReactNode }) {
  const { tx } = useLocaleContext();
  return <>{typeof children === "string" ? tx(children) : children}</>;
}
