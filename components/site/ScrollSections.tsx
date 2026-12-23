"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { T, useLocaleContext } from "@/lib/i18n/locale-context";
import { Pill } from "./ui";
import styles from "./scroll.module.css";

/** Marks children matching `selector` as lit once they pass `line` (share of the screen height). */
function useLit<E extends HTMLElement>(selector: string, line: number) {
  const ref = useRef<E>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.dataset.scroll = "on";
    const parts = [...root.querySelectorAll<HTMLElement>(selector)];
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = window.innerHeight * line;
      parts.forEach((part) => part.toggleAttribute("data-lit", part.getBoundingClientRect().top < limit));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [selector, line]);
  return ref;
}

export type ExpertiseItem = { title: string; body: string };

/** Edge-to-edge photograph that stays put while a timeline beside it lights up step by step. */
export function StickyExpertise({ id, title, image, items, cta }: { id: string; title: string; image: string; items: readonly ExpertiseItem[]; cta?: { href: string; label: string } }) {
  const ref = useLit<HTMLElement>("li", 0.62);
  return (
    <section ref={ref} id={id} className={styles.expertise} aria-labelledby={`${id}-title`} data-still>
      <div className={styles.photo}><Image src={image} alt="" fill sizes="(max-width: 1000px) 100vw, 56vw" /></div>
      <div className={styles.steps}>
        <h2 id={`${id}-title`}><T>{title}</T></h2>
        <ol>
          {items.map((item) => (
            <li key={item.title}>
              <span aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3.5 3.5l9 9M12.5 5v7.5H5" stroke="currentColor" strokeWidth="1.2" /></svg></span>
              <h3><T>{item.title}</T></h3>
              <p><T>{item.body}</T></p>
            </li>
          ))}
        </ol>
        {cta ? <Pill href={cta.href}><T>{cta.label}</T></Pill> : null}
      </div>
    </section>
  );
}

/** Photograph across the whole window; it drifts slightly slower than the page. */
export function FullPhoto({ image, title, body, cta }: { image: string; title: ReactNode; body?: ReactNode; cta?: { href: string; label: string } }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      const progress = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      root.style.setProperty("--drift", `${Math.max(-1, Math.min(1, progress)) * -7}%`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <section ref={ref} className={styles.full}>
      <Image src={image} alt="" fill sizes="100vw" />
      <div>
        <h2><T>{title}</T></h2>
        {body ? <p><T>{body}</T></p> : null}
        {cta ? <Pill href={cta.href} tone="white"><T>{cta.label}</T></Pill> : null}
      </div>
    </section>
  );
}

export type Testimonial = { quote: string; name?: string; role: string; company: string; image: string; logo?: { src: string; width: number; height: number } };

/** One client quote whose words darken as they are read. */
function Quote({ item }: { item: Testimonial }) {
  const { tx, locale } = useLocaleContext();
  const ref = useLit<HTMLDivElement>("[data-word]", 0.7);
  const quote = tx(item.quote);
  // Chinese has no spaces: light it phrase by phrase.
  const words = locale === "zh-hk" ? quote.split(/(?<=[，。；：？！])/) : quote.split(/(?<= )/);
  return (
    <div ref={ref}>
      <blockquote>{words.map((word, index) => <span key={index} data-word="">{word}</span>)}</blockquote>
      <div className={styles.person}>
        <p>{item.name ? <><strong>{item.name}</strong>{tx(item.role)}, {item.company}</> : <><strong>{tx(item.role)}</strong>{item.company}</>}</p>
        {item.logo ? <Image src={item.logo.src} alt="" width={item.logo.width} height={item.logo.height} unoptimized /> : null}
      </div>
    </div>
  );
}

/** Client quotes, one at a time, beside a dark contact card. */
export function Feedback({ items }: { items: readonly Testimonial[] }) {
  const { tx } = useLocaleContext();
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((index + by + items.length) % items.length);
  return (
    <section id="feedback" className={styles.feedback} aria-labelledby="feedback-title">
      <div className={styles.quote}>
        <div className={styles.quoteHead}>
          <h2 id="feedback-title">{tx("Customer feedback")}</h2>
          {items.length > 1 ? (
            <div>
              <button type="button" aria-label={tx("Previous")} onClick={() => step(-1)}>←</button>
              <button type="button" aria-label={tx("Next")} onClick={() => step(1)}>→</button>
            </div>
          ) : null}
        </div>
        <div aria-live="polite"><Quote key={index} item={items[index]} /></div>
      </div>
      <div className={styles.ask}>
        <div><Image key={index} src={items[index].image} alt="" fill sizes="(max-width: 1000px) 100vw, 600px" /></div>
        <p>{tx("Bring us the system that slows your team down")}</p>
        <Pill href="/en/contact" tone="white">{tx("Contact us")}</Pill>
      </div>
    </section>
  );
}
