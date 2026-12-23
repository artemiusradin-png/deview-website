"use client";

import Image from "next/image";
import { T, useLocaleContext } from "@/lib/i18n/locale-context";
import { Diagram, type DiagramSpec } from "./Diagram";
import styles from "./features.module.css";

export type Feature = {
  title: string;
  body: string;
  /** "phone" is a cut-out handset, "screen" a wide interface or website. */
  visual: { kind: "phone" | "screen"; src: string; alt: string } | { kind: "diagram"; spec: DiagramSpec };
  /** Names the project a real screen comes from. */
  from?: string;
};

/** Picture-led rows: one visual, one heading and one sentence each. */
export function FeatureRows({ items }: { items: readonly Feature[] }) {
  const { tx } = useLocaleContext();
  return (
    <div className={styles.rows}>
      {items.map((item, index) => (
        <article key={item.title} className={styles.row}>
          <div className={styles.stage} data-tone={index % 3} data-wipe="">
            {item.visual.kind === "diagram" ? (
              <Diagram spec={item.visual.spec} />
            ) : (
              <span className={styles[item.visual.kind]}><Image src={item.visual.src} alt={tx(item.visual.alt)} fill sizes="(max-width: 900px) 90vw, 720px" /></span>
            )}
          </div>
          <div className={styles.text}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h2><T>{item.title}</T></h2>
            <p><T>{item.body}</T></p>
            {item.from ? <small><T>From our work</T>: {item.from}</small> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
