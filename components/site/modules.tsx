import Image from "next/image";
import Link from "@/components/SiteLink";
import type { ReactNode } from "react";
import { T } from "@/lib/i18n/locale-context";
import { Arrow, Pill } from "./ui";
import styles from "./page.module.css";

type Cta = { href: string; label: string };
type HeroProps = {
  label: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  cta?: Cta;
  image: string;
  imageAlt?: string;
  /** "contain" suits drawings and product mock-ups, "cover" suits photographs. */
  fit?: "cover" | "contain";
  children?: ReactNode;
};

/** Rounded photograph with the page title over it. */
export function PhotoHero({ label, title, body, cta, image, children }: HeroProps) {
  return (
    <header className={styles.photoHero}>
      <Image src={image} alt="" fill preload sizes="100vw" />
      <div className={styles.heroText}>
        <div className={styles.heroLabel}><T>{label}</T></div>
        <h1><T>{title}</T></h1>
        {body ? <p><T>{body}</T></p> : null}
        {cta ? <Pill href={cta.href} tone="white"><T>{cta.label}</T></Pill> : null}
        {children}
      </div>
    </header>
  );
}

/** Light panel with the title on the left, image on the right. */
export function SplitHero({ label, title, body, cta, image, imageAlt = "", fit = "cover", children }: HeroProps) {
  return (
    <header className={styles.splitHero}>
      <div className={styles.splitText}>
        <div className={styles.heroLabel}><T>{label}</T></div>
        <h1><T>{title}</T></h1>
        {body ? <p><T>{body}</T></p> : null}
        {cta ? <Pill href={cta.href}><T>{cta.label}</T></Pill> : null}
        {children}
      </div>
      <div className={styles.splitImage} data-fit={fit}>
        <Image src={image} alt={imageAlt} fill preload sizes="(max-width: 1000px) 100vw, 50vw" />
      </div>
    </header>
  );
}

export function Section({ id, title, lead, children }: { id: string; title?: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={title ? `${id}-title` : undefined}>
      {title ? <h2 id={`${id}-title`}><T>{title}</T></h2> : null}
      {lead ? <p className={styles.lead}><T>{lead}</T></p> : null}
      {children}
    </section>
  );
}

export type TextCardItem = { id?: string; title: string; body?: ReactNode; href?: string; points?: readonly string[] };

/** Grey cards in a grid: title, one line, optional points and link. */
export function TextCards({ items, columns = 2, numbered = false }: { items: readonly TextCardItem[]; columns?: 2 | 3; numbered?: boolean }) {
  return (
    <ul className={styles.cards} data-columns={columns}>
      {items.map((item, index) => {
        const content = (
          <>
            {numbered ? <span className={styles.cardNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> : null}
            <h3><T>{item.title}</T></h3>
            {item.body ? <p><T>{item.body}</T></p> : null}
            {item.points?.length ? <ul>{item.points.map((point) => <li key={point}><T>{point}</T></li>)}</ul> : null}
            {item.href ? <span className={styles.cardLink}><T>Learn more</T> <Arrow /></span> : null}
          </>
        );
        return (
          <li key={item.title} id={item.id}>
            {item.href ? <Link href={item.href} className={styles.card}>{content}</Link> : <div className={styles.card}>{content}</div>}
          </li>
        );
      })}
    </ul>
  );
}

/** Hairline list of label and value. */
export function Rows({ items }: { items: readonly { label: string; value: ReactNode }[] }) {
  return (
    <dl className={styles.rows}>
      {items.map((item) => <div key={item.label}><dt><T>{item.label}</T></dt><dd><T>{item.value}</T></dd></div>)}
    </dl>
  );
}

export function LinkRows({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <ul className={styles.linkRows}>
      {items.map((item) => (
        <li key={item.href + item.label}>
          {item.href.startsWith("http") ? (
            <a href={item.href} target="_blank" rel="noopener noreferrer"><span><T>{item.label}</T><span className="sr-only"> (<T>opens in a new tab</T>)</span></span><Arrow /></a>
          ) : (
            <Link href={item.href}><span><T>{item.label}</T></span><Arrow /></Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: readonly string[] }) {
  return <ul className={styles.chips}>{items.map((item) => <li key={item}><T>{item}</T></li>)}</ul>;
}

export function Faqs({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className={styles.faqs}>
      {items.map((item) => <details key={item.q}><summary><T>{item.q}</T></summary><p><T>{item.a}</T></p></details>)}
    </div>
  );
}

/** Dark band for the one message on the page that needs weight. */
export function DarkPanel({ title, body, cta, image }: { title: ReactNode; body: ReactNode; cta?: Cta; image?: string }) {
  return (
    <section className={styles.dark}>
      <div>
        <h2><T>{title}</T></h2>
        <div className={styles.darkBody}>{body}</div>
        {cta ? <Pill href={cta.href} tone="accent"><T>{cta.label}</T></Pill> : null}
      </div>
      {image ? <div className={styles.darkImage}><Image src={image} alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" /></div> : null}
    </section>
  );
}

export type CaseCardData = { href: string; company: string; headline: string; image: string; imageAlt?: string; logo?: { src: string; width: number; height: number; alt: string }; tag?: string };

export function CaseCard({ item }: { item: CaseCardData }) {
  return (
    <Link href={item.href} className={styles.caseCard}>
      <span className={styles.caseImage} data-wipe=""><Image src={item.image} alt={item.imageAlt ?? ""} fill sizes="(max-width: 760px) 100vw, 60vw" /></span>
      <span className={styles.caseMeta}><strong><T>{item.company}</T></strong>{item.tag ? <span><T>{item.tag}</T></span> : null}</span>
      <h3><T>{item.headline}</T></h3>
      <span className={styles.cardLink}><T>View case study</T> <Arrow /></span>
    </Link>
  );
}

export function CaseCards({ title = "Related case studies", items }: { title?: string; items: readonly CaseCardData[] }) {
  return (
    <section className={styles.related} aria-labelledby="related-title">
      <h2 id="related-title"><T>{title}</T></h2>
      <ul>{items.map((item) => <li key={item.href + item.company}><CaseCard item={item} /></li>)}</ul>
    </section>
  );
}
