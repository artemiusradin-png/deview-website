"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { isTranslated, splitLocale } from "@/lib/i18n/routing";
import { SiteHeader } from "./SiteHeader";
import { useReveal } from "./site/useReveal";

/**
 * Pages built from the shared modules in components/site. Every other page is a text page and
 * takes its typography from `.site-interior` in app/editorial.css.
 */
const MODULE_PAGES = /^$|^(services|case-studies)(\/|$)|^about$|^industries\/[^/]+$/;

export function SiteFrame({ children }: { children: ReactNode }) {
  const { locale, tx } = useLocaleContext();
  const pathname = usePathname();
  const path = splitLocale(pathname).path.slice(1);
  const translated = isTranslated(path);
  useReveal(pathname);
  // Deview Marketing brings its own header, footer and look.
  if (path === "marketing" || path.startsWith("marketing/")) return <>{children}</>;
  return (
    <div className={MODULE_PAGES.test(path) ? "site-modules" : "site-interior"} data-page={path || "home"}>
      <SiteHeader />
      {locale !== "en" && !translated ? <p className="language-note">{tx("This page is available in English only.")}</p> : null}
      {children}
    </div>
  );
}
