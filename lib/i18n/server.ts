import type { Metadata } from "next";
import { SITE_URL, withSocialMetadata } from "@/lib/seo";
import { LOCALES, LOCALE_INFO, isLocale } from "./routing";
import { de } from "./strings/de";
import { zhHk } from "./strings/zh-hk";
import type { Strings, Tx } from "./translate";
import type { Locale } from "./types";

const STRINGS: Record<Locale, Strings> = { en: {}, de, "zh-hk": zhHk };

/** Translator for server components and metadata. Client components use `tx` from the locale context. */
export const getTx = (locale: string): Tx => {
  const strings = isLocale(locale) ? STRINGS[locale] : {};
  return (text) => strings[text] ?? text;
};

/** Canonical and hreflang links for a page that exists in every language. */
export const localizedAlternates = (locale: string, path: string): Metadata["alternates"] => ({
  canonical: `${SITE_URL}/${locale}${path}`,
  languages: {
    ...Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].tag, `${SITE_URL}/${l}${path}`])),
    "x-default": `${SITE_URL}/en${path}`,
  },
});

/** Title, description, canonical and hreflang for one translated page. */
export function localizedMetadata(locale: string, path: string, page: { title?: string; description?: string; openGraph?: Metadata["openGraph"] }): Metadata {
  const tx = getTx(locale);
  const tag = isLocale(locale) ? LOCALE_INFO[locale].tag : "en";
  return withSocialMetadata({
    ...(page.title ? { title: tx(page.title) } : {}),
    ...(page.description ? { description: tx(page.description) } : {}),
    alternates: localizedAlternates(locale, path),
    openGraph: { ...page.openGraph, locale: tag.replace("-", "_") },
  });
}

/** `export const generateMetadata = pageMetadata("/about", {...})` */
export const pageMetadata =
  (path: string, page: { title?: string; description?: string }) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> =>
    localizedMetadata((await params).locale, path, page);
