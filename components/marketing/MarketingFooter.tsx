import NextLink from "next/link";
import Link from "@/components/SiteLink";
import { T } from "@/lib/i18n/locale-context";
import { VIGNERONS_PATH } from "@/lib/marketing-vignerons";
import { LEGAL_ENTITY, OFFICES, SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import styles from "./marketing.module.css";

export function MarketingFooter() {
  return (
    <footer className={styles.footer}>
      <div>
        <strong>Deview Marketing</strong>
        <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
        <span>{OFFICES.map((office, index) => <span key={office.name}>{index ? " · " : ""}<T>{office.name}</T></span>)}</span>
      </div>
      <div>
        <NextLink href={VIGNERONS_PATH} hrefLang="fr" lang="fr">Sites internet pour vignerons (FR)</NextLink>
        <Link href="/en"><T>Deview software</T></Link>
        <Link href="/en/privacy"><T>Privacy Policy</T></Link>
        <span>© {new Date().getFullYear()} Deview · {LEGAL_ENTITY.name}</span>
      </div>
    </footer>
  );
}
