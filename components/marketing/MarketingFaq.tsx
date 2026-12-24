import { T } from "@/lib/i18n/locale-context";
import styles from "./marketing.module.css";

/** Questions and answers. Closed answers stay in the HTML, so search engines and AI assistants can read them. */
export function MarketingFaq({ title = "Questions", items }: { title?: string; items: readonly { q: string; a: string }[] }) {
  return (
    <section id="questions" className={styles.section} aria-labelledby="questions-title">
      <h2 id="questions-title" className={styles.heading}><T>{title}</T></h2>
      <div className={styles.faq}>
        {items.map((item) => (
          <details key={item.q}>
            <summary><h3><T>{item.q}</T></h3></summary>
            <p><T>{item.a}</T></p>
          </details>
        ))}
      </div>
    </section>
  );
}
