"use client";

import { sentenceCase } from "@/lib/i18n/translate";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { SiteFooter } from "@/components/SiteFooter";
import { TeamGrid } from "@/components/TeamGrid";
import { CaseCards, TextCards } from "@/components/site/modules";
import page from "@/components/site/page.module.css";
import { Pill, SectionHead } from "@/components/site/ui";
import { caseCards } from "@/lib/case-cards";
import { OFFICES } from "@/lib/site-contact";
import { FullPhoto } from "@/components/site/ScrollSections";
import { T, useLocaleContext } from "@/lib/i18n/locale-context";
import { NAV_INDUSTRIES } from "@/lib/site-nav";
import styles from "./about.module.css";

/** Short versions of the four values, in the same order as dict.aboutPage.values. */
const PRINCIPLES = [
  { title: "Working systems only", body: "Everything we build goes live: connected to real data, running real workflows." },
  { title: "Outcome before architecture", body: "We size the cost of the problem first. If the return isn't clear, we don't start building." },
  { title: "Your data stays yours", body: "Every system runs in your environment. No shared platforms, and you own what we build." },
  { title: "Human judgment stays in place", body: "AI handles the volume. It flags the exceptions; your team makes the call." },
];

export function AboutContent() {
  const { dict, localePath, tx } = useLocaleContext();
  const { team, board } = dict.aboutPage;

  return (
    <>
      <main className={page.page}>
        <header className={styles.intro}>
          <h1><T>Good people. Better systems.</T></h1>
          <div>
            <p><T>Deview is a custom software development company. We build products, AI, data and cloud systems, and enterprise platforms for financial and industrial companies.</T></p>
            <Pill href={localePath("/contact")}><T>Contact us</T></Pill>
          </div>
        </header>

        <section className={styles.bento} aria-label={tx("Deview at a glance")}>
          <div className={styles.photo}><Image src="/images/stock/team-meeting-900.webp" alt="" fill preload sizes="(max-width: 760px) 100vw, 50vw" /></div>
          <div className={styles.ink}><strong>15+</strong><span><T>years building enterprise software, starting with planning and reporting systems for international oil and gas projects in 2010</T></span></div>
          <div className={styles.gold}><strong>{team.size}</strong><span><T>engineers and specialists. The people who scope your project build it.</T></span></div>
          <div className={styles.offices}>
            <h2><T>Four offices</T></h2>
            <ul>{OFFICES.map((office) => <li key={office.name}><T>{office.name}</T><span><T>{office.region}</T></span></li>)}</ul>
          </div>
          <div className={styles.grey}><strong>17,000+</strong><span><T>borrower records supported in Covenant Desk, our lending platform</T></span></div>
        </section>

        <section className={styles.section} aria-labelledby="principles-title">
          <SectionHead id="principles-title" title="How we work with you" aside={<Pill href={localePath("/how-we-work")} tone="soft"><T>See the full process</T></Pill>} />
          <div className={styles.flush}><TextCards numbered items={PRINCIPLES} /></div>
        </section>

        <FullPhoto image="/images/stock/earth-network-1200.webp" title="One team across four offices" body="Stuttgart, Vancouver, Edinburgh and Hong Kong." cta={{ href: "/en/contact", label: "Contact us" }} />

        <section className={styles.section} aria-labelledby="process-title">
          <SectionHead id="process-title" title="From first call to live system" />
          <ol className={styles.phases}>
            {dict.howWeWorkPage.phases.map((phase) => (
              <li key={phase.number}>
                <span>{phase.number}</span>
                <h3>{sentenceCase(phase.label)}</h3>
                <p>{phase.deliverable}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="team-title">
          <SectionHead id="team-title" title="The people who build and ship" />
          <TeamGrid variant="grid" />
        </section>

        <section className={styles.section} aria-labelledby="board-title">
          <SectionHead id="board-title" title={board.title.replace(/\.$/, "")} label={board.label} />
          <TeamGrid variant="grid" people={board.members} label={board.label} />
        </section>

        <section className={styles.section} aria-labelledby="industries-title">
          <SectionHead id="industries-title" title="Industries we work in" />
          <ul className={styles.industries}>
            {NAV_INDUSTRIES.map((industry) => <li key={industry.id}><Link href={localePath(industry.href)}><T>{industry.name}</T></Link></li>)}
          </ul>
        </section>

        <CaseCards title="Selected work" items={caseCards("covenant-desk", "agroplatforma", "enerquest")} />
      </main>
      <SiteFooter />
    </>
  );
}
