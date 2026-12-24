"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { LOCALES, LOCALE_COOKIE, LOCALE_INFO } from "@/lib/i18n/routing";
import { MARKETING_MENU, MARKETING_PATH } from "@/lib/marketing";
import { SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import styles from "./marketing.module.css";

/**
 * Deview Marketing's own bar and full-screen menu. The main site header is not shown on these pages.
 * A page for one audience passes its own `home` and `menu`; it then leaves out the links to the software side.
 */
export function MarketingHeader({ home, menu: items = MARKETING_MENU }: { home?: string; menu?: { href: string; label: string }[] }) {
  const { locale, localePath, tx } = useLocaleContext();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = button.current;
    // Locked on <html>, not <body>: the header stays sticky and the page keeps its place.
    document.documentElement.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
      }
      if (event.key !== "Tab" || !menu.current || !toggle) return;
      // Keep the focus between the menu and its close button.
      const stops = [toggle, ...menu.current.querySelectorAll<HTMLElement>("a")];
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a href="#page-content" className={styles.skip}>{tx("Skip to content")}</a>
      {home ? null : <p className={styles.topBar}>{tx("A branch of Deview")} — <Link href={localePath("")}>{tx("visit Deview software")}</Link></p>}
      <header className={styles.header} data-open={open}>
        <Link href={home ?? localePath(MARKETING_PATH)} className={styles.logo} onClick={() => setOpen(false)}>Deview <em>Marketing</em></Link>
        <button ref={button} type="button" className={styles.burger} aria-expanded={open} aria-controls="marketing-menu" aria-label={tx(open ? "Close menu" : "Open menu")} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </header>
      <div ref={menu} id="marketing-menu" className={styles.menu} hidden={!open}>
        <nav aria-label={tx("Main navigation")}>
          {items.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{tx(item.label)}</a>)}
          {home ? null : <Link href={localePath("")}>{tx("Deview software")}</Link>}
        </nav>
        <div className={styles.menuFoot}>
          <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
          <span>
            {/* Full page load on purpose: each language is its own document. */}
            {LOCALES.map((l) => (
              <a
                key={l}
                href={`/${l}${MARKETING_PATH}`}
                hrefLang={LOCALE_INFO[l].tag}
                lang={LOCALE_INFO[l].tag}
                aria-current={!home && l === locale ? "true" : undefined}
                onClick={() => {
                  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
                }}
              >
                {LOCALE_INFO[l].name}
              </a>
            ))}
          </span>
        </div>
      </div>
      <span id="page-content" tabIndex={-1} />
    </>
  );
}
