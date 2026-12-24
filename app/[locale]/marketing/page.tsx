import type { Viewport } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import Link from "@/components/SiteLink";
import { MarketingContact } from "@/components/marketing/MarketingContact";
import { MarketingFaq } from "@/components/marketing/MarketingFaq";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { GrowingFilm, ProjectStage, RoundCursor } from "@/components/marketing/MarketingMotion";
import styles from "@/components/marketing/marketing.module.css";
import { T } from "@/lib/i18n/locale-context";
import { getTx, pageMetadata } from "@/lib/i18n/server";
import { MARKETING_FAQ, MARKETING_PATH, MARKETING_PROJECTS, MARKETING_SERVICES, MARKETING_STARTS, MARQUEE_ROWS } from "@/lib/marketing";
import { marketingFonts } from "@/lib/marketing-fonts";
import { MARKETING_PAGES, marketingPagePath } from "@/lib/marketing-pages";
import { SITE_URL } from "@/lib/seo";
import { faqNode, graph, marketingNode } from "@/lib/structured-data";

export const generateMetadata = pageMetadata(MARKETING_PATH, {
  title: "Deview Marketing: Storytelling, Filming, Content, SEO & GEO",
  description: "Deview Marketing creates stories, films, content and websites, and gets them found on Google and in AI answers.",
});

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#000000" };

export default async function MarketingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tx = getTx(locale);
  const servicePage = (group: string) => MARKETING_PAGES.find((page) => page.group === group);
  return (
    <div className={`${styles.brand} ${marketingFonts}`}>
      <JsonLd data={graph(marketingNode, faqNode(`${SITE_URL}/${locale}${MARKETING_PATH}`, MARKETING_FAQ.map(({ q, a }) => ({ q: tx(q), a: tx(a) }))))} />
      <div className={styles.lines} aria-hidden="true"><span /><span /><span /><span /></div>
      <MarketingHeader />
      <main data-still="">
        <section className={styles.hero}>
          <p className={styles.kicker}><T>We are Deview Marketing</T></p>
          <h1><T>Good companies deserve better stories</T></h1>
          <div className={styles.heroLinks}>
            <a href="#contact" className={styles.heroCta}><T>Start a project</T></a>
            <a href="https://www.linkedin.com/company/115044062" target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (<T>opens in a new tab</T>)</span></a>
          </div>
        </section>

        <GrowingFilm src="/video/deview-marketing.mp4" poster="/video/deview-marketing-poster.jpg">
          <h2><T>We write it, film it, build it and get it found</T></h2>
          <p><T>One team from the first idea to the first enquiry.</T></p>
        </GrowingFilm>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="sr-only"><T>Work</T></h2>
          <ol className={styles.projects}>
            {MARKETING_PROJECTS.map((project, index) => {
              const body = (
                <>
                  <span className={styles.projectImage}><Image className={styles.wide} src={project.image} alt="" fill sizes="54vw" /><Image className={styles.tall} src={project.phoneImage} alt="" fill sizes="100vw" /></span>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 style={{ "--picture": `url(${project.image})` } as CSSProperties}>{project.name}</h3>
                  <p><T>{project.line}</T></p>
                </>
              );
              return (
                <ProjectStage key={project.name}>
                  {project.href
                    ? <a href={project.href} target="_blank" rel="noopener noreferrer">{body}<span className={styles.visit}><T>Visit website</T> ↗<span className="sr-only"> (<T>opens in a new tab</T>)</span></span></a>
                    : <div>{body}</div>}
                </ProjectStage>
              );
            })}
          </ol>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          {MARQUEE_ROWS.map((row) => (
            <div key={row[0]}>
              {[0, 1, 2, 3].map((copy) => <p key={copy}>{row.map((word) => <span key={word}><T>{word}</T></span>)}</p>)}
            </div>
          ))}
        </div>

        <section id="services" className={styles.section} aria-labelledby="services-title">
          <h2 id="services-title" className={styles.heading}><T>What we do</T></h2>
          <div className={styles.groups}>
          {MARKETING_SERVICES.map((group) => {
            const page = servicePage(group.title);
            return (
            <div key={group.title} className={styles.group}>
              <h3>{page ? <Link href={`/en${marketingPagePath(page.slug)}`}><T>{group.title}</T></Link> : <T>{group.title}</T>}</h3>
              <ul>
                {group.items.map((item) => <li key={item.name}><strong><T>{item.name}</T></strong><span><T>{item.line}</T></span></li>)}
              </ul>
            </div>
            );
          })}
          </div>
        </section>

        <section id="start" className={styles.section} aria-labelledby="start-title">
          <h2 id="start-title" className={styles.heading}><T>Ways to start</T></h2>
          <ul className={styles.starts}>
            {MARKETING_STARTS.map((start) => (
              <li key={start.title}>
                <a href="#contact">
                  <Image src={start.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
                  <h3><T>{start.title}</T></h3>
                  <p><T>{start.line}</T></p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <MarketingFaq items={MARKETING_FAQ} />

        <MarketingContact />
      </main>
      <MarketingFooter />
      <RoundCursor />
    </div>
  );
}
