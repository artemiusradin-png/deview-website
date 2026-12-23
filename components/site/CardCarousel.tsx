"use client";

import { useRef, type ReactNode } from "react";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { StepButton } from "./ui";
import styles from "./carousel.module.css";

/** Swipeable row of cards with previous/next buttons. */
export function CardCarousel({ label, head, children }: { label: string; head?: ReactNode; children: ReactNode }) {
  const { tx } = useLocaleContext();
  const track = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (!list || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: still ? "auto" : "smooth" });
  };
  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <div>{head}</div>
        <div className={styles.steps}>
          <StepButton direction="previous" label={`${tx("Previous")}: ${tx(label)}`} onClick={() => move(-1)} />
          <StepButton direction="next" label={`${tx("Next")}: ${tx(label)}`} onClick={() => move(1)} />
        </div>
      </div>
      <ul ref={track} className={styles.track} aria-label={tx(label)} tabIndex={0}>
        {children}
      </ul>
    </div>
  );
}
