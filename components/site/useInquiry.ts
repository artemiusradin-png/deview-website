"use client";

import { useState, type FormEvent } from "react";
import { getAttributionContext } from "@/lib/analytics/events";
import { buildInquiryMailto } from "@/lib/site-contact";

/** Sends an inquiry form to /api/contact. `topic` is written above the message so we know where it came from. */
export function useInquiry(topic?: string) {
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
      details: topic ? `[${topic}]\n${text("details")}` : text("details"),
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

  return { status, emailDraft, submit };
}
