"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/SiteLink";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { StepButton } from "./ui";
import styles from "./accordion.module.css";

export type AccordionPanel = {
  id: string;
  /** Short name, rotated on the closed panel. */
  label: string;
  title: ReactNode;
  /** The page's h1 belongs in the first panel of the hero only. */
  heading?: "h1" | "h2" | "h3";
  body: ReactNode;
  image: string;
  video?: string;
  action?: { href: string; label: string };
};

const AUTO_ADVANCE = 7000;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Silent looping film, played only while its panel is open and motion is welcome. */
function PanelVideo({ src, poster, playing }: { src: string; poster: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing && !reducedMotion()) void video.play().catch(() => undefined);
    else video.pause();
  }, [playing]);
  return <video ref={ref} className={styles.media} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />;
}

/**
 * One wide open panel beside narrow blurred ones; choosing a closed panel swaps them. The hero
 * moves on by itself until the visitor points at it, uses it or presses pause.
 * On phones the closed panels become a stacked list under the open one.
 */
export function HorizontalAccordion({ panels, label, size = "hero", aside }: { panels: AccordionPanel[]; label: string; size?: "hero" | "section"; aside?: ReactNode }) {
  const { tx } = useLocaleContext();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(size === "hero");
  const [hover, setHover] = useState(false);
  const choose = (index: number) => {
    setAuto(false);
    setActive((index + panels.length) % panels.length);
  };

  useEffect(() => {
    if (!auto || hover || reducedMotion() || window.matchMedia("(max-width: 900px)").matches) return;
    const timer = setTimeout(() => setActive((current) => (current + 1) % panels.length), AUTO_ADVANCE);
    return () => clearTimeout(timer);
  }, [auto, hover, active, panels.length]);

  return (
    <div
      className={styles.root}
      data-size={size}
      role="group"
      aria-label={tx(label)}
      style={{ "--after": panels.length - 1 - active } as CSSProperties}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {panels.map((panel, index) => {
        const open = index === active;
        const Heading = panel.heading ?? "h3";
        return (
          <article key={panel.id} className={styles.panel} data-open={open}>
            {panel.video ? (
              <PanelVideo src={panel.video} poster={panel.image} playing={open} />
            ) : (
              <Image src={panel.image} alt="" fill sizes="(max-width: 900px) 100vw, 80vw" className={styles.media} preload={size === "hero" && index === 0} />
            )}
            <div className={styles.content} inert={!open}>
              <Heading className={styles.title}>{panel.title}</Heading>
              <div className={styles.body}>{panel.body}</div>
              {panel.action ? <Link href={panel.action.href} className={styles.action}>{panel.action.label} <span aria-hidden="true">↗</span></Link> : null}
            </div>
            {open ? (
              <span className={styles.tag} aria-hidden="true">{panel.label}<i /></span>
            ) : (
              <button type="button" className={styles.opener} onClick={() => choose(index)}>
                <i aria-hidden="true" />
                <span className={styles.openerLabel}>{panel.label}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            )}
          </article>
        );
      })}
      <div className={styles.steps}>
        {size === "hero" ? (
          <button type="button" className={styles.pause} aria-label={tx(auto ? "Pause" : "Play")} onClick={() => setAuto(!auto)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto ? "M9 8v8M15 8v8" : "m10 8 6 4-6 4z"} stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
          </button>
        ) : null}
        <StepButton direction="previous" label={tx("Previous panel")} onClick={() => choose(active - 1)} />
        <StepButton direction="next" label={tx("Next panel")} onClick={() => choose(active + 1)} />
      </div>
      {aside}
    </div>
  );
}
