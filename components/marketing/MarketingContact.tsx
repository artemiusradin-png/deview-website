"use client";

import { useInquiry } from "@/components/site/useInquiry";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import styles from "./marketing.module.css";

type Props = { title?: string; intro?: string; topic?: string };

export function MarketingContact({ title = "What should people know about you?", intro = "Tell us in a few lines. We reply within 1–2 business days.", topic = "Deview Marketing" }: Props) {
  const { tx } = useLocaleContext();
  const { status, emailDraft, submit } = useInquiry(topic);
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title" className={styles.heading}>{tx(title)}</h2>
        <p>{tx(intro)}</p>
        <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
      </div>
      <form onSubmit={submit} aria-busy={status === "sending"}>
        <label>{tx("Full name")}<input name="name" autoComplete="name" required maxLength={200} /></label>
        <label>{tx("Work email")}<input name="email" type="email" autoComplete="email" required maxLength={320} /></label>
        <label>{tx("Company (optional)")}<input name="company" autoComplete="organization" maxLength={200} /></label>
        <label>{tx("What do you need?")}<textarea name="details" required minLength={10} maxLength={4900} rows={3} /></label>
        <div className={styles.honeypot} aria-hidden="true">
          <label>{tx("Leave this empty")}<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" className={styles.button} disabled={status === "sending"}>{tx(status === "sending" ? "Sending…" : "Send")}</button>
        <div role="status" aria-live="polite">
          {status === "success" ? <p>{tx("Thanks. We reply within 1–2 business days.")}</p> : null}
          {status === "error" ? <p>{tx("We couldn’t send this just now. Your details are still here, so you can try again.")} {emailDraft ? <a href={emailDraft}>{tx("Send it from your email app")}</a> : null}</p> : null}
        </div>
      </form>
    </section>
  );
}
