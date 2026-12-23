import Link from "@/components/SiteLink";
import type { ReactNode } from "react";
import { T } from "@/lib/i18n/locale-context";
import styles from "./ui.module.css";

/** Thin north-east arrow used on every pill, card and link. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`${styles.arrow} ${className ?? ""}`}>
      <path d="M3.5 12.5 12.5 3.5M5 3.5h7.5V11" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

type PillProps = { href: string; tone?: "ink" | "soft" | "white" | "accent"; children: ReactNode };

export function Pill({ href, tone = "ink", children }: PillProps) {
  return (
    <Link href={href} className={styles.pill} data-tone={tone}>
      {children} <Arrow />
    </Link>
  );
}

/** Round previous/next buttons for the panel and card carousels. */
export function StepButton({
  direction,
  label,
  onClick,
  disabled,
}: {
  direction: "previous" | "next";
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button type="button" className={styles.step} aria-label={label} onClick={onClick} disabled={disabled}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={direction === "next" ? "M4 12h16m-6-6 6 6-6 6" : "M20 12H4m6-6-6 6 6 6"}
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    </button>
  );
}

export function SectionHead({
  label,
  title,
  id,
  aside,
}: {
  label?: string;
  title: ReactNode;
  id?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={styles.head}>
      <div>
        {label ? <p className={styles.label}><T>{label}</T></p> : null}
        <h2 id={id} className={styles.title}><T>{title}</T></h2>
      </div>
      {aside}
    </div>
  );
}
