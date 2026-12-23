"use client";

import Link from "@/components/SiteLink";
import { useEffect, useState, type ReactNode } from "react";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { Arrow } from "./ui";
import styles from "./page.module.css";

export type PageSection = { id: string; label: string };

/** Page body with a sticky list of its sections on the left; the current one is marked. */
export function SectionedPage({ sections, children }: { sections: PageSection[]; children: ReactNode }) {
  const { tx } = useLocaleContext();
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const update = () => {
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4);
      setActive(passed.at(-1)?.id ?? sections[0]?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);
  return (
    <div className={styles.sectioned}>
      <aside className={styles.side}>
        <nav aria-label={tx("On this page")}>
          <ul>
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} aria-current={s.id === active ? "true" : undefined}>{tx(s.label)}</a></li>
            ))}
          </ul>
        </nav>
        <Link href="/en/contact" className={styles.sideCard}>{tx("Have a project in mind?")}<strong>{tx("Get in touch")} <Arrow /></strong></Link>
      </aside>
      <div className={styles.sections}>{children}</div>
    </div>
  );
}
