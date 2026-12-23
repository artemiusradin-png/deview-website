"use client";

import { useEffect } from "react";

/** What fades up as it scrolls into view; [data-wipe] pictures are uncovered instead. */
const TARGETS = "main h2, main h2 ~ p, main section li, main section dl > div, main figure, [data-wipe]";
/** Parts that move on their own, or that must never be hidden. */
const SKIP = "[data-still], [data-still] *, li li, details *, nav *";

/**
 * Scroll reveals for the whole site. Only elements still below the screen are hidden, and only
 * once this script runs, so text is never missing without JavaScript or for crawlers.
 */
export function useReveal(pathname: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => !el.matches(SKIP) && el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    const show = (el: HTMLElement) => {
      el.dataset.reveal = "in";
      // Clean up afterwards: a leftover transform would break sticky cards and hover effects.
      window.setTimeout(() => {
        delete el.dataset.reveal;
        el.style.removeProperty("--delay");
      }, 1700);
    };
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          show(entry.target as HTMLElement);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    elements.forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children] : [];
      // Neighbours arrive one after another.
      if (el.matches("li, dl > div")) el.style.setProperty("--delay", `${Math.min(siblings.indexOf(el), 5) * 140}ms`);
      el.dataset.reveal = "out";
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      elements.forEach((el) => delete el.dataset.reveal);
    };
  }, [pathname]);
}
