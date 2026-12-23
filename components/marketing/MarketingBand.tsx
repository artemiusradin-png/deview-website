import Image from "next/image";
import Link from "@/components/SiteLink";
import { T } from "@/lib/i18n/locale-context";
import { MARKETING_PATH, MARQUEE_ROWS } from "@/lib/marketing";
import { marketingFonts } from "@/lib/marketing-fonts";
import styles from "./marketing.module.css";

/** Full-width doorway to Deview Marketing, in that branch's own look. */
export function MarketingBand() {
  return (
    <section id="marketing" className={`${styles.home} ${marketingFonts}`} aria-labelledby="marketing-title" data-still="">
      <Image src="/images/marketing/film-set.webp" alt="" fill sizes="100vw" />
      <div className={styles.homeInner}>
        <p className={styles.homeLogo}>Deview <em>Marketing</em></p>
        <h2 id="marketing-title"><T>Good companies deserve better stories</T></h2>
        <p className={styles.homeText}><T>Our marketing branch writes, films and designs your story, and gets it found on Google and in AI answers.</T></p>
        <Link href={`/en${MARKETING_PATH}`}><T>Enter Deview Marketing</T></Link>
      </div>
      <div className={styles.marquee} aria-hidden="true">
        <div>{[0, 1, 2, 3].map((copy) => <p key={copy}>{MARQUEE_ROWS.flat().map((word) => <span key={word}><T>{word}</T></span>)}</p>)}</div>
      </div>
    </section>
  );
}
