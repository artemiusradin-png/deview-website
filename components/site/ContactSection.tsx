"use client";

import { useState, type FormEvent } from "react";
import { SITE_INQUIRY_EMAIL, buildInquiryMailto } from "@/lib/site-contact";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { getAttributionContext } from "@/lib/analytics/events";
import { Arrow } from "./ui";
import styles from "./contact.module.css";

const NEXT_STEPS = [
  { title: "An engineer replies", body: "Within 1–2 business days." },
  { title: "We agree on the scope", body: "You get a written plan of what we would build." },
  { title: "You get a fixed price", body: "Agreed before any work starts." },
];

/** The inquiry form and next steps that close every page. Posts to /api/contact. */
export function ContactSection() {
  const { tx } = useLocaleContext();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const inquiry = {
      name: text("name"),
      email: text("email"),
      company: text("company"),
      details: text("details"),
      honeypot: String(data.get("company_website") ?? ""),
    };
    setStatus("sending");
    setEmailDraft(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...inquiry, attribution: getAttributionContext() }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok) {
        setStatus("success");
        form.reset();
        return;
      }
    } catch {
      // Fall through to the email fallback below.
    }
    setEmailDraft(buildInquiryMailto(inquiry));
    setStatus("error");
  }

  return (
    <section id="contact-form" className={styles.section} aria-labelledby="contact-form-title">
      <div className={styles.formSide}>
        <h2 id="contact-form-title" className={styles.title}>{tx("Tell us what you need built.")}</h2>
        <p className={styles.lead}>{tx("An engineer replies within 1–2 business days.")}</p>
        <form onSubmit={submit} aria-busy={status === "sending"} className={styles.form}>
          <label>{tx("Full name")}<input name="name" autoComplete="name" required maxLength={200} /></label>
          <label>{tx("Work email")}<input name="email" type="email" autoComplete="email" required maxLength={320} /></label>
          <label className={styles.wide}>{tx("Company (optional)")}<input name="company" autoComplete="organization" maxLength={200} /></label>
          <label className={styles.wide}>{tx("What do you need?")}<textarea name="details" required minLength={10} maxLength={5000} rows={3} /></label>
          <div className={styles.honeypot} aria-hidden="true">
            <label>{tx("Leave this empty")}<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className={styles.actions}>
            <button type="submit" disabled={status === "sending"}>{status === "sending" ? tx("Sending…") : tx("Send")} <Arrow /></button>
            <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
          </div>
          <div role="status" aria-live="polite" className={styles.feedback}>
            {status === "success" ? <p>{tx("Thanks. We reply within 1–2 business days.")}</p> : null}
            {status === "error" ? (
              <p>{tx("We couldn’t send this just now. Your details are still here, so you can try again.")} {emailDraft ? <a href={emailDraft}>{tx("Send it from your email app")}</a> : null}</p>
            ) : null}
          </div>
        </form>
      </div>
      <div className={styles.nextSide}>
        <h2 className={styles.quoteTitle}>{tx("What happens next")}</h2>
        <ol>
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title}><span aria-hidden="true">{index + 1}</span><strong>{tx(step.title)}</strong>{tx(step.body)}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
