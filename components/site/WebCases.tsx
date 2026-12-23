import Image from "next/image";
import { T } from "@/lib/i18n/locale-context";
import { WEB_CASES, type WebCase } from "@/lib/web-cases";
import { Arrow } from "./ui";
import styles from "./web-cases.module.css";

function Site({ site }: { site: WebCase }) {
  return (
    <>
      <span className={styles.shot}><Image src={site.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" /></span>
      <strong>{site.name} {site.href ? <Arrow /> : null}</strong>
      <span><T>{site.line}</T></span>
    </>
  );
}

/** Websites as large screenshots, linked when the site is online. */
export function WebCases() {
  return (
    <ul className={styles.sites}>
      {WEB_CASES.map((site) => (
        <li key={site.name}>
          {site.href ? (
            <a href={site.href} target="_blank" rel="noopener noreferrer">
              <Site site={site} />
              <span className="sr-only"> (<T>opens in a new tab</T>)</span>
            </a>
          ) : <Site site={site} />}
        </li>
      ))}
    </ul>
  );
}
