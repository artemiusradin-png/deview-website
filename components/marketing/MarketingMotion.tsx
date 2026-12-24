"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import styles from "./marketing.module.css";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Film that grows to the full screen as you scroll, shows its text, then fades to black. */
export function GrowingFilm({ src, poster, children }: { src: string; poster: string; children: ReactNode }) {
  const { tx } = useLocaleContext();
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    const video = film.current;
    if (!el || !video || reduced()) return;
    el.dataset.motion = "on";
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      const part = (from: number, to: number) => Math.min(1, Math.max(0, (done - from) / (to - from)));
      el.style.setProperty("--grow", String(part(0, 0.35)));
      el.style.setProperty("--text", String(part(0.35, 0.5)));
      el.style.setProperty("--dark", String(part(0.78, 1)));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={root} className={styles.film}>
      <div className={styles.filmStage}>
        <div className={styles.filmFrame}>
          <video ref={film} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={tx("Film cameras, a microphone and a typewriter in low light")} />
        </div>
        <div className={styles.filmText}>{children}</div>
      </div>
    </div>
  );
}

/** Marks a project as active while it fills the screen: its picture opens and the title turns white. `eager` opens it as soon as it is in view. */
export function ProjectStage({ children, eager = false }: { children: ReactNode; eager?: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-active", entry.isIntersecting), { rootMargin: eager ? "0px" : "-46% 0px -46% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);
  return <li ref={ref} className={styles.project}>{children}</li>;
}

/** The template's round cursor. Mouse only; the normal cursor stays visible. */
export function RoundCursor() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const dot = ref.current;
    if (!dot || reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      dot.dataset.on = event.target instanceof Element && event.target.closest("a, button") ? "link" : "page";
    };
    const leave = () => delete dot.dataset.on;
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <span ref={ref} className={styles.cursor} aria-hidden="true"><span /></span>;
}
