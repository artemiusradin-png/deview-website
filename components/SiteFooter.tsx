"use client";

import { useEffect, useRef } from "react";
import Link from "@/components/SiteLink";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { LEGAL_ENTITY, OFFICES, SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import { NAV_ALL_SERVICES, NAV_INDUSTRIES } from "@/lib/site-nav";
import { publishedHubs } from "@/lib/solutions/hubs";
import { solutionPath } from "@/lib/solutions/types";
import { ContactSection } from "./site/ContactSection";
import styles from "./site-footer.module.css";

type FooterGroup = { title: string; links: { text: string; href: string }[] };

const REGION_PATH = "/industries/oil-and-gas/regions";
const MARKET_PATH = "/industries/oil-and-gas/markets";

const GROUPS: FooterGroup[][] = [
  [
    { title: "Services", links: [...NAV_ALL_SERVICES.map((s) => ({ text: s.name, href: s.href })), { text: "All services", href: "/services" }] },
    { title: "Industries", links: NAV_INDUSTRIES.map((i) => ({ text: i.name, href: i.href })) },
  ],
  [
    {
      title: "Solutions",
      links: [{ text: "Solutions library", href: "/solutions" }, ...publishedHubs().map((hub) => ({ text: hub.navLabel, href: solutionPath(hub.slug) }))],
    },
    {
      title: "Resources",
      links: [
        { text: "Engineering workbooks", href: "/resources" },
        { text: "Automation playbook", href: "/resources/automation-playbook" },
        { text: "AI guide: lending", href: "/resources/ai-guide-lending" },
        { text: "Loan system checklist", href: "/resources/loan-management-system-checklist" },
        { text: "AI security checklist", href: "/resources/ai-security-checklist" },
      ],
    },
  ],
  [
    {
      title: "Energy & oilfield",
      links: [
        { text: "Middle East", href: `${REGION_PATH}/middle-east` },
        { text: "North Africa", href: `${REGION_PATH}/north-africa` },
        { text: "West & Central Africa", href: `${REGION_PATH}/west-central-africa` },
        { text: "East Africa", href: `${REGION_PATH}/east-africa` },
        { text: "Southern Africa", href: `${REGION_PATH}/southern-africa` },
        { text: "United Arab Emirates", href: `${MARKET_PATH}/united-arab-emirates` },
        { text: "Saudi Arabia", href: `${MARKET_PATH}/saudi-arabia` },
        { text: "Nigeria", href: `${MARKET_PATH}/nigeria` },
      ],
    },
    { title: "Markets", links: [{ text: "Asia-Pacific", href: "/markets" }] },
    { title: "Deview Marketing", links: [
        { text: "Brand storytelling", href: "/marketing/brand-storytelling" },
        { text: "Film and content", href: "/marketing/film-and-content" },
        { text: "SEO and GEO", href: "/marketing/seo-and-geo" },
        { text: "Web design", href: "/marketing/web-design" },
      ] },
  ],
  [
    {
      title: "Company",
      links: [
        { text: "About us", href: "/about" },
        { text: "Clients", href: "/case-studies" },
        { text: "How we work", href: "/how-we-work" },
        { text: "Outcomes", href: "/outcomes" },
        { text: "Use cases", href: "/use-cases" },
        { text: "Tech stack", href: "/stack" },
        { text: "Insights", href: "/insights" },
        { text: "FAQ", href: "/faq" },
        { text: "Client portal", href: "/client-portal" },
        { text: "Contact us", href: "/contact" },
      ],
    },
  ],
];

/** Contact form plus footer. `hideCta` drops the form on pages that have their own. */
export function SiteFooter({ hideCta = false }: { hideCta?: boolean; rootPrefix?: string }) {
  const { localePath, tx } = useLocaleContext();
  const groups = useRef<HTMLElement>(null);

  // Lists fold up on phones. They are open in the HTML, so crawlers and visitors without JavaScript see every link.
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 640px)");
    const fold = () =>
      groups.current?.querySelectorAll("details").forEach((group) => {
        group.open = !phone.matches;
        const summary = group.querySelector("summary");
        if (summary) summary.tabIndex = phone.matches ? 0 : -1;
      });
    fold();
    phone.addEventListener("change", fold);
    return () => phone.removeEventListener("change", fold);
  }, []);

  return (
    <>
      {hideCta ? null : <ContactSection />}
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.brand}>
            <Link href={localePath("")} className={styles.wordmark} aria-label={tx("Deview home")}>DEVIEW</Link>
            <address>
              <strong>{tx("Offices")}</strong>
              {OFFICES.map((office) => <span key={office.name}>{tx(office.name)}</span>)}
            </address>
            <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
            <a href="https://www.linkedin.com/company/115044062" target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> ({tx("opens in a new tab")})</span></a>
          </div>
          <nav ref={groups} className={styles.columns} aria-label={tx("Footer")}>
            {GROUPS.map((column) => (
              <div key={column[0].title}>
                {column.map((group) => (
                  <details key={group.title} className={styles.group} open>
                    <summary><h2>{tx(group.title)}</h2></summary>
                    <ul>{group.links.map((link) => <li key={link.href}><Link href={localePath(link.href)}>{tx(link.text)}</Link></li>)}</ul>
                  </details>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} Deview</span>
          <span>{LEGAL_ENTITY.name}</span>
        </div>
      </footer>
    </>
  );
}
