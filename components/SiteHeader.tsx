"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CreditCard, Factory, Fuel, Globe, Landmark, LayoutGrid, Scale, ShieldCheck, Sprout, type LucideIcon } from "lucide-react";
import Link from "@/components/SiteLink";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { LOCALES, LOCALE_COOKIE, LOCALE_INFO, splitLocale } from "@/lib/i18n/routing";
import { NAV_ALL_SERVICES, NAV_COMPANY, NAV_INDUSTRIES } from "@/lib/site-nav";
import { Arrow } from "./site/ui";
import styles from "./site-header.module.css";

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  lending: Landmark, "oil-and-gas": Fuel, agriculture: Sprout, manufacturing: Factory, banking: CreditCard, insurance: ShieldCheck, legal: Scale,
};
const ALL_SOLUTIONS = { id: "all", name: "All solutions", line: "Browse every system by industry and problem.", href: "/solutions", image: "/images/home/services-architecture.webp" };

type MenuId = "services" | "industries" | "about" | "language";
/** Moving across a gap between the bar and a panel should not close the panel. */
const CLOSE_DELAY = 220;

export function SiteHeader() {
  const { locale, localePath, tx } = useLocaleContext();
  const pathname = usePathname();
  /** The page a menu was opened on is kept with it, so following a link closes the menu. */
  const [menu, setMenu] = useState<{ id: MenuId; path: string } | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [service, setService] = useState(NAV_ALL_SERVICES[0].id);
  const [industry, setIndustry] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openMenu = menu?.path === pathname ? menu.id : null;
  const mobileOpen = mobilePath === pathname;
  const activeService = NAV_ALL_SERVICES.find((item) => item.id === service) ?? NAV_ALL_SERVICES[0];
  const industries = [...NAV_INDUSTRIES, ALL_SOLUTIONS];
  const shown = industries.find((item) => item.id === industry);

  useEffect(() => () => clearTimeout(closing.current), []);

  useEffect(() => {
    if (!openMenu) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [openMenu]);

  // Escape closes either menu wherever focus is, and returns focus to the button that opened it.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (mobileOpen) menuButton.current?.focus();
      else root.current?.querySelector<HTMLElement>(`[aria-controls="menu-${openMenu}"]`)?.focus();
      setMenu(null);
      setMobilePath(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => {
    clearTimeout(closing.current);
    setMenu(null);
    setMobilePath(null);
  };
  const isMouse = (event: ReactPointerEvent) => event.pointerType === "mouse";
  const hoverOpen = (id: MenuId) => (event: ReactPointerEvent) => {
    if (!isMouse(event)) return;
    clearTimeout(closing.current);
    setMenu({ id, path: pathname });
  };
  const hoverClose = (event: ReactPointerEvent) => {
    if (!isMouse(event)) return;
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setMenu(null), CLOSE_DELAY);
  };
  const keepOpen = () => clearTimeout(closing.current);

  const current = (href: string) =>
    pathname === localePath(href) || pathname.startsWith(`${localePath(href)}/`) ? "page" : undefined;

  /** Opens on hover. A mouse click keeps it open; touch and keyboard toggle it. */
  const trigger = (id: MenuId, label: ReactNode, isCurrent: boolean, name?: string) => (
    <button
      type="button"
      className={styles.link}
      data-current={isCurrent}
      aria-label={name}
      aria-expanded={openMenu === id}
      aria-controls={`menu-${id}`}
      onPointerEnter={hoverOpen(id)}
      onPointerLeave={hoverClose}
      onClick={(event) => {
        const mouse = event.detail > 0 && (event.nativeEvent as PointerEvent).pointerType === "mouse";
        setMenu(openMenu === id && !mouse ? null : { id, path: pathname });
      }}
    >
      {label}
    </button>
  );
  const plain = (href: string, label: string) => (
    <Link href={localePath(href)} className={styles.link} data-current={!!current(href)} aria-current={current(href)} onClick={close}>{tx(label)}</Link>
  );
  const panel = (id: MenuId, children: ReactNode) => (
    <div id={`menu-${id}`} className={styles.panel} data-menu={id} hidden={openMenu !== id} onPointerEnter={keepOpen} onPointerLeave={hoverClose}>{children}</div>
  );

  /** Full page load on purpose: each language is its own document. */
  const languageLinks = LOCALES.map((l) => (
    <a
      key={l}
      href={`/${l}${splitLocale(pathname).path}`}
      hrefLang={LOCALE_INFO[l].tag}
      lang={LOCALE_INFO[l].tag}
      aria-current={l === locale ? "true" : undefined}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {LOCALE_INFO[l].name}
    </a>
  ));

  const mobileGroup = (label: string, links: { name: string; href: string }[], all?: { name: string; href: string }) => (
    <details>
      <summary>{tx(label)}</summary>
      <ul>
        {(all ? [all, ...links] : links).map((link) => (
          <li key={link.href}><Link href={localePath(link.href)} onClick={close}>{tx(link.name)}</Link></li>
        ))}
      </ul>
    </details>
  );

  return (
    <>
      <a href="#page-content" className={styles.skip}>{tx("Skip to content")}</a>
      <header ref={root} className={styles.header} data-open={!!openMenu || mobileOpen}>
        <div className={styles.bar}>
          <Link href={localePath("")} className={styles.wordmark} aria-label={tx("Deview home")} onClick={close}>DEVIEW</Link>
          <nav className={styles.nav} aria-label={tx("Main navigation")}>
            {trigger("services", tx("Services"), pathname.startsWith(localePath("/services")))}
            {trigger("industries", tx("Industries"), pathname.startsWith(localePath("/industries")) || pathname.startsWith(localePath("/solutions")))}
            {plain("/case-studies", "Clients")}
            {trigger("about", tx("About us"), NAV_COMPANY.some((item) => pathname.startsWith(localePath(item.href))))}
            {plain("/insights", "Insights")}
          </nav>
          <div className={styles.language} onPointerLeave={hoverClose}>
            {trigger("language", LOCALE_INFO[locale].short, false, `${tx("Language")}: ${LOCALE_INFO[locale].name}`)}
            <div id="menu-language" className={styles.languageMenu} hidden={openMenu !== "language"} onPointerEnter={keepOpen}>{languageLinks}</div>
          </div>
          <Link href={localePath("/contact")} className={styles.contact} onClick={close}>{tx("Contact us")} <Arrow /></Link>
          <button
            ref={menuButton}
            type="button"
            className={styles.burger}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={tx(mobileOpen ? "Close menu" : "Open menu")}
            onClick={() => setMobilePath(mobileOpen ? null : pathname)}
          >
            <span /><span />
          </button>
        </div>

        {panel("services", (
          <>
            <ul className={styles.categories}>
              {NAV_ALL_SERVICES.map((item) => (
                <li key={item.id} data-branch={item.id === "marketing" ? "" : undefined}>
                  <Link href={localePath(item.href)} data-active={item.id === activeService.id} onPointerEnter={() => setService(item.id)} onFocus={() => setService(item.id)} onClick={close}>
                    <strong>{tx(item.name)}</strong><span>{tx(item.title)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={styles.cells}>
              {activeService.items.slice(0, 5).map((item) => (
                <li key={item.name}>
                  <Link href={localePath(activeService.href)} onClick={close}><strong>{tx(item.name)}</strong>{item.line ? <span>{tx(item.line)}</span> : null}</Link>
                </li>
              ))}
              <li><Link href={localePath("/services")} className={styles.all} onClick={close}><strong>{tx("All services")}</strong><Arrow /></Link></li>
            </ul>
          </>
        ))}

        {panel("industries", (
          <>
            <ul className={styles.sectors}>
              {industries.map((item) => {
                const Icon = INDUSTRY_ICONS[item.id] ?? LayoutGrid;
                return (
                  <li key={item.id}>
                    <Link href={localePath(item.href)} onPointerEnter={() => setIndustry(item.id)} onFocus={() => setIndustry(item.id)} onClick={close}>
                      <Icon aria-hidden="true" strokeWidth={1.1} /><strong>{tx(item.name)}</strong>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className={styles.preview}>
              <p>{tx(shown?.name ?? "Software for the sectors we know")}</p>
              <span>{tx(shown?.line ?? "Seven industries, one engineering team.")}</span>
              <div>
                {industries.map((item, index) => (
                  <Image key={item.id} src={item.image} alt="" fill sizes="640px" data-active={shown ? item.id === shown.id : index === 1} />
                ))}
              </div>
            </div>
          </>
        ))}

        {panel("about", (
          <ul className={styles.company}>
            {NAV_COMPANY.map((item) => (
              <li key={item.href}>
                <Link href={localePath(item.href)} onClick={close}>
                  <strong>{tx(item.name)}</strong><span>{tx(item.line)}</span>
                  <span className={styles.companyImage}><Image src={item.image} alt="" fill sizes="320px" /></span>
                </Link>
              </li>
            ))}
          </ul>
        ))}

        <nav id="mobile-navigation" className={styles.mobile} hidden={!mobileOpen} aria-label={tx("Mobile navigation")}>
          {mobileGroup("Services", NAV_ALL_SERVICES, { name: "All services", href: "/services" })}
          {mobileGroup("Industries", NAV_INDUSTRIES, { name: "All solutions", href: "/solutions" })}
          <Link href={localePath("/case-studies")} onClick={close}>{tx("Clients")}</Link>
          {mobileGroup("About us", NAV_COMPANY)}
          <Link href={localePath("/insights")} onClick={close}>{tx("Insights")}</Link>
          <div className={styles.mobileLanguages}><Globe aria-hidden="true" strokeWidth={1.3} />{languageLinks}</div>
          <Link href={localePath("/contact")} className={styles.mobileContact} onClick={close}>{tx("Contact us")} <Arrow /></Link>
        </nav>
      </header>
      <div className={styles.shade} data-open={!!openMenu && openMenu !== "language"} aria-hidden="true" />
      <span id="page-content" tabIndex={-1} />
    </>
  );
}
