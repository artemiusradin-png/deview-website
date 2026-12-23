"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "@/components/SiteLink";
import { useLocaleContext } from "@/lib/i18n/locale-context";
import { Arrow } from "./ui";
import styles from "./story.module.css";

export type Story = { id: string; client: string; logo?: { src: string; width: number; height: number }; title: string; line: string; image: string; href: string };

/** Client stories: one wide picture beside blurred ones, each with its client named underneath. */
export function StoryAccordion({ stories, label }: { stories: Story[]; label: string }) {
  const { tx } = useLocaleContext();
  const [active, setActive] = useState(0);
  return (
    <div className={styles.root} role="group" aria-label={tx(label)}>
      {stories.map((story, index) => {
        const open = index === active;
        const client = story.logo ? (
          <Image src={story.logo.src} alt={tx(story.client)} width={story.logo.width} height={story.logo.height} unoptimized />
        ) : (
          <strong>{tx(story.client)}</strong>
        );
        return (
          <article key={story.id} className={styles.story} data-open={open}>
            <div className={styles.picture}>
              <Image src={story.image} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" />
              {open ? <h3>{tx(story.title)}</h3> : (
                <button type="button" onClick={() => setActive(index)} aria-label={`${tx("Show")}: ${tx(story.client)}`}><span aria-hidden="true" /></button>
              )}
            </div>
            <div className={styles.caption}>
              {client}
              {open ? <><p>{tx(story.line)}</p><Link href={story.href} style={{ paddingBlock: 10 }}>{tx("View case study")} <Arrow /></Link></> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
