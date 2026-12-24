"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import styles from "./marketing.module.css";

/** The screen a design is shown on inside the frame. Both have the shape of the frame. */
const LAPTOP = { width: 1440, height: 960 };
const PHONE = { width: 390, height: 505 };

/**
 * A real website in a frame. It browses itself while its project is active, so its films and animations play.
 * It can be paused, and opens full screen to use freely. The pictures show until the site has loaded.
 */
export function WebsiteTour({ name, src, wide, tall }: { name: string; src: string; wide: string; tall: string }) {
  const { tx } = useLocaleContext();
  const root = useRef<HTMLDivElement>(null);
  const site = useRef<HTMLIFrameElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const [frame, setFrame] = useState({ ...LAPTOP, scale: 1 });
  const label = `${tx("See the whole website")}: ${name}`;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const phone = window.matchMedia("(max-width: 700px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fit = () => {
      const screen = phone.matches ? PHONE : LAPTOP;
      const scale = el.clientWidth / screen.width;
      setFrame({ width: screen.width, height: Math.ceil(el.clientHeight / scale), scale });
    };
    fit();
    const size = new ResizeObserver(fit);
    size.observe(el);
    // Loads one screen ahead, runs while at least half of the frame can be seen.
    const load = new IntersectionObserver(([entry]) => entry.isIntersecting && !calm && setNear(true), { rootMargin: "100% 0px" });
    const run = new IntersectionObserver(([entry]) => setActive(entry.intersectionRatio >= 0.5), { threshold: [0, 0.5] });
    load.observe(el);
    run.observe(el);
    const onMessage = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === site.current?.contentWindow && event.data?.demo === "ready") setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => {
      size.disconnect();
      load.disconnect();
      run.disconnect();
      window.removeEventListener("message", onMessage);
    };
  }, []);

  useEffect(() => {
    if (ready) site.current?.contentWindow?.postMessage({ tour: active && !paused && !open }, window.location.origin);
  }, [ready, active, paused, open]);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closed = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
  };

  return (
    <div ref={root} className={`${styles.projectImage} ${styles.tour}`}>
      <Image className={styles.wide} src={wide} alt="" fill sizes="54vw" />
      <Image className={styles.tall} src={tall} alt="" fill sizes="100vw" />
      {near ? (
        <iframe
          ref={site}
          src={`${src}/index.html?tour`}
          title={name}
          tabIndex={-1}
          aria-hidden="true"
          allow="autoplay"
          data-ready={ready}
          style={{ width: frame.width, height: frame.height, transform: `scale(${frame.scale})` }}
        />
      ) : null}
      <button type="button" className={styles.tourPicture} onClick={show} tabIndex={-1} aria-hidden="true" />
      <div className={styles.tourButtons}>
        {near ? (
          <button type="button" className={styles.tourPause} onClick={() => setPaused(!paused)} aria-label={`${tx(paused ? "Play" : "Pause")}: ${name}`}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{paused ? <path d="M4 2l10 6-10 6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}</svg>
          </button>
        ) : null}
        <button type="button" onClick={show} aria-label={label}>{tx("See it all")}</button>
      </div>
      <dialog ref={dialog} className={styles.tourDialog} aria-label={name} onClose={closed}>
        <div className={styles.tourBar}>
          <strong>{name}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>{tx("Close")}</button>
        </div>
        {open ? <iframe src={`${src}/index.html`} title={name} allow="autoplay" /> : null}
      </dialog>
    </div>
  );
}
