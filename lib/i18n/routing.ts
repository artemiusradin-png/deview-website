import type { Locale } from "./types";

export const LOCALES: readonly Locale[] = ["en", "de", "zh-hk"];
export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Set when a visitor picks a language, or is first sent to one. An explicit choice always wins over the country. */
export const LOCALE_COOKIE = "deview-locale";

/** What each language calls itself, its short form in the header, and its code for <html lang> and hreflang. */
export const LOCALE_INFO: Record<Locale, { name: string; short: string; tag: string }> = {
  en: { name: "English", short: "EN", tag: "en" },
  de: { name: "Deutsch", short: "DE", tag: "de" },
  "zh-hk": { name: "繁體中文（香港）", short: "繁", tag: "zh-HK" },
};

/** The language shown first, by the country a visitor arrives from. Everyone else gets English. */
const COUNTRY_LOCALE: Record<string, Locale> = { DE: "de", AT: "de", CH: "de", LI: "de", HK: "zh-hk", MO: "zh-hk" };
export const localeForCountry = (country: string | null): Locale => (country && COUNTRY_LOCALE[country]) || "en";

/** Pages with translated copy (path without the language). The rest keep an English body inside a translated frame. */
const TRANSLATED = /^$|^(services|case-studies)(\/[^/]+)?$|^(about|marketing|contact|how-we-work|faq|stack)$|^industries\/[^/]+$/;
export const isTranslated = (path: string) => TRANSLATED.test(path.replace(/[?#].*$/, "").replace(/^\/|\/$/g, ""));

/** "/de/services" → { locale: "de", path: "/services" } */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  const locale = first.toLowerCase();
  return isLocale(locale) ? { locale, path: rest.length ? `/${rest.join("/")}` : "" } : { locale: null, path: pathname === "/" ? "" : pathname };
}
