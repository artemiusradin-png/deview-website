"use client";

import { sentenceCase } from "@/lib/i18n/translate";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { SiteFooter } from "@/components/SiteFooter";
import { CardCarousel } from "@/components/site/CardCarousel";
import { HorizontalAccordion, type AccordionPanel } from "@/components/site/HorizontalAccordion";
import { Feedback, FullPhoto, StickyExpertise } from "@/components/site/ScrollSections";
import { ServiceGraphic } from "@/components/site/ServiceGraphic";
import { StoryAccordion, type Story } from "@/components/site/StoryAccordion";
import { WebCases } from "@/components/site/WebCases";
import { CaseCard } from "@/components/site/modules";
import { Arrow, Pill, SectionHead } from "@/components/site/ui";
import { INSIGHT_ARTICLES } from "@/lib/insights";
import { toCaseCard } from "@/lib/case-cards";
import { CASE_LIBRARY } from "@/lib/case-studies";
import { ENERGY_EXPERTISE } from "@/lib/energy";
import { T, useLocaleContext } from "@/lib/i18n/locale-context";
import { NAV_INDUSTRIES, NAV_SERVICES, NAV_WEB } from "@/lib/site-nav";
import { TESTIMONIALS } from "@/lib/testimonials";
import styles from "./home.module.css";

const REASONS = [
  { title: "The people you meet build it", body: "You work directly with the engineers who scope, design and ship your system." },
  { title: "One price, agreed first", body: "You get a written scope and a fixed price before the build starts." },
  { title: "Your cloud, your code", body: "The system runs in your own environment, and you own what we build." },
  { title: "Enterprise work since 2010", body: "Our team started with planning, control and reporting for international oil and gas projects." },
];

const HIGHLIGHTS = [
  { value: "15+", label: "years building enterprise software" },
  { value: "17,000+", label: "borrower records supported in Covenant Desk" },
  { value: "< 30 sec", label: "from field diagnosis to draft quote in AgroPlatforma" },
  { value: "4", label: "offices: Stuttgart, Vancouver, Edinburgh and Hong Kong" },
];

const CLIENT_LOGOS = [
  { name: "EnerQuest Energy", src: "/client-logos/enerquest-white.png", width: 383, height: 91 },
  { name: "Jetfans", src: "/client-logos/jetfans-horizontal-white.png", width: 245, height: 70 },
  { name: "Grand Finance", src: "/client-logos/grand-finance-white.png", width: 149, height: 47 },
  { name: "Nextair", src: "/client-logos/nextair-wide-white.png", width: 626, height: 160 },
  { name: "KK Credit", src: "/client-logos/kk-credit-white.png", width: 494, height: 86 },
  { name: "Wah Wei Credit", src: "/client-logos/wah-wei-credit-white.png", width: 390, height: 137 },
  { name: "Every Success Credit", src: "/client-logos/every-success-white.png", width: 400, height: 357 },
  { name: "StorePilot AI", src: "/client-logos/storepilot.svg", width: 168, height: 32 },
  { name: "EVDEV", src: "/client-logos/evdev.svg", width: 96, height: 19 },
  { name: "Fizkultura", src: "/client-logos/fizkultura.png", width: 118, height: 79 },
];

const STORIES = [
  { id: "covenant-desk", client: "Covenant Desk", title: "17,000+ borrower records in one governed view", line: "An AI lending platform for management, staff and borrowers.", image: "/images/cases/covenant-desk/laptop.webp" },
  { id: "agroplatforma", client: "AgroPlatforma", title: "Field diagnosis to draft quote in under 30 seconds", line: "Three AI agents working in a mobile app and Salesforce.", image: "/images/site/harvest.webp" },
  { id: "enerquest", client: "EnerQuest Energy", title: "Production, equipment and exceptions in one workspace", line: "A production management pilot for Nigerian asset teams.", image: "/images/site/case-enerquest.webp" },
  { id: "senior-care-documentation", client: "Swiss senior-care provider", title: "74% less documentation time on every nursing shift", line: "Bilingual care notes, handovers and compliance reports.", image: "/images/site/swiss-town.webp" },
  { id: "jetfans", client: "Jetfans", title: "Technical enquiries captured, read and filed in one CRM", line: "Document reading and a custom CRM for regional teams.", image: "/images/site/ventilation-fan.webp" },
];

/** Every project the accordion does not already show. */
const MORE_CASES = CASE_LIBRARY.filter((entry) => !STORIES.some((story) => story.id === entry.id)).map(toCaseCard);

export function HomeContent({ heroVideoSrc, heroVideoPoster }: { heroVideoSrc: string; heroVideoPoster: string }) {
  const { dict, localePath, tx } = useLocaleContext();

  const heroPanels: AccordionPanel[] = [
    {
      id: "software",
      label: tx("Custom software"),
      heading: "h1",
      title: tx("Custom software for financial and industrial companies"),
      body: <p><T>Product engineering, AI, data and cloud from one team that has built enterprise systems since 2010.</T></p>,
      image: heroVideoPoster,
      video: heroVideoSrc,
    },
    {
      id: "ai",
      label: tx("AI & data"),
      heading: "h2",
      title: tx("AI that works inside your systems"),
      body: <p><T>Assistants, agents and document AI connected to your own data, with people approving what matters.</T></p>,
      image: "/images/stock/earth-network-1200.webp",
      action: { href: localePath("/services/ai-development"), label: tx("Explore AI/ML engineering") },
    },
    {
      id: "lending",
      label: tx("Lending"),
      heading: "h2",
      title: tx("Every loan in one system, from enquiry to repayment"),
      body: <p><T>Loan management, borrower portals and credit workflows, in use at five Hong Kong lenders.</T></p>,
      image: "/images/site/hong-kong-harbour.webp",
      action: { href: localePath("/industries/lending"), label: tx("Explore lending") },
    },
    {
      id: "energy",
      label: tx("Oil & gas"),
      heading: "h2",
      title: tx("One operating picture, from the field to management"),
      body: <p><T>Planning, engineering data and field reporting, connected to the systems you already run.</T></p>,
      image: "/images/site/refinery.webp",
      action: { href: localePath("/industries/oil-and-gas"), label: tx("Explore oil & gas") },
    },
  ];

  const stories: Story[] = STORIES.map((story) => ({
    ...story,
    href: localePath(`/case-studies/${story.id}`),
    logo: CASE_LIBRARY.find((entry) => entry.id === story.id && entry.logo && entry.logo.width >= 80)?.logo,
  }));

  return (
    <>
      <main className={styles.page}>
        <section className={styles.hero}>
          <HorizontalAccordion
            panels={heroPanels}
            label="What Deview does"
            aside={
              <Link href={localePath("/contact")} className={styles.consult}>
                <span className={styles.consultImage}><Image src="/images/stock/team-meeting-900.webp" alt="" fill sizes="250px" /></span>
                <span><T>Talk to an engineer about your project</T></span>
                <strong><T>Contact us</T> <Arrow /></strong>
              </Link>
            }
          />
        </section>

        <section className={styles.section} aria-labelledby="services-title">
          <SectionHead id="services-title" title="How we help your business move forward" />
          <ol className={styles.stack}>
            {NAV_SERVICES.map((service, index) => (
              <li key={service.id} style={{ "--i": index } as CSSProperties} data-still>
                <h3><T>{service.name}</T></h3>
                <div className={styles.stackText}>
                  <p><T>{service.title}</T></p>
                  <ol className={styles.stackItems}>
                    {service.items.slice(0, 4).map((item, itemIndex) => (
                      <li key={item.name}><span>{String(itemIndex + 1).padStart(2, "0")}</span><T>{item.name}</T></li>
                    ))}
                  </ol>
                  <Pill href={localePath(service.href)} tone="soft"><T>View service</T><span className="sr-only">: <T>{service.name}</T></span></Pill>
                </div>
                <ServiceGraphic index={index} />
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="why-title">
          <SectionHead id="why-title" title="Why trust Deview" />
          <ol className={styles.reasons}>
            {REASONS.map((reason, index) => (
              <li key={reason.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3><T>{reason.title}</T></h3>
                <p><T>{reason.body}</T></p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="stories-title">
          <SectionHead id="stories-title" title="Client success stories" aside={<Pill href={localePath("/case-studies")} tone="soft"><T>View all case studies</T></Pill>} />
          <StoryAccordion stories={stories} label="Case studies" />
          <div className={styles.moreCases}>
            <CardCarousel label="Case studies" head={<h3><T>More client work</T></h3>}>
              {MORE_CASES.map((item) => <li key={item.company}><CaseCard item={item} /></li>)}
            </CardCarousel>
          </div>
        </section>

        <section className={styles.highlights} aria-labelledby="highlights-title">
          <div className={styles.inner}>
            <SectionHead id="highlights-title" title="Company highlights" aside={<Pill href={localePath("/about")} tone="white"><T>About us</T></Pill>} />
            <dl className={styles.numbers}>
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}><dt><T>{item.label}</T></dt><dd>{item.value}</dd></div>
              ))}
            </dl>
          </div>
          {/* The second copy makes the row loop without a gap. */}
          <div className={styles.marquee} data-still>
            {[false, true].map((copy) => (
              <ul key={String(copy)} className={styles.logos} aria-label={copy ? undefined : tx("Selected clients")} aria-hidden={copy}>
                {CLIENT_LOGOS.map((logo) => (
                  <li key={logo.name}><Image src={logo.src} alt={copy ? "" : logo.name} width={logo.width} height={logo.height} unoptimized /></li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <StickyExpertise
          id="energy"
          title="Our energy sector technology expertise"
          image="/images/site/refinery.webp"
          items={ENERGY_EXPERTISE}
          cta={{ href: localePath("/industries/oil-and-gas"), label: "Explore oil & gas" }}
        />

        <section id="industries" className={styles.industries} aria-labelledby="industries-title">
          <div className={styles.inner}>
            <CardCarousel label="Industries" head={<SectionHead id="industries-title" title="Industries" />}>
              {NAV_INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <Link href={localePath(industry.href)} className={styles.industry}>
                    <h3><T>{industry.name}</T></h3>
                    <ul>{industry.points.map((point) => <li key={point}><T>{point}</T></li>)}</ul>
                    <span className={styles.industryImage}>
                      <Image src={industry.image} alt="" fill sizes="(max-width: 640px) 84vw, 400px" />
                    </span>
                  </Link>
                </li>
              ))}
            </CardCarousel>
          </div>
        </section>

        <Feedback items={TESTIMONIALS} />

        <section id="web" className={styles.section} aria-labelledby="web-title">
          <SectionHead id="web-title" label={NAV_WEB.name} title="Websites that bring you customers" aside={<Pill href={localePath(NAV_WEB.href)} tone="soft"><T>Explore Deview Web</T></Pill>} />
          <ul className={styles.webItems}>
            {NAV_WEB.items.map((item) => <li key={item.name}><strong><T>{item.name}</T></strong><T>{item.line}</T></li>)}
          </ul>
          <WebCases />
        </section>

        <FullPhoto
          image="/images/site/fields.webp"
          title="Software for the places where work happens"
          body="Fields, plants, branches and wards. We build for the people who use the system every day."
          cta={{ href: localePath("/case-studies"), label: "View all case studies" }}
        />

        <section className={styles.section} aria-labelledby="insights-title">
          <SectionHead id="insights-title" title="Expert insights" aside={<Pill href={localePath("/insights")} tone="soft"><T>View all insights</T></Pill>} />
          <ul className={styles.insights}>
            {dict.insights.articles.map((article, index) => {
              const meta = INSIGHT_ARTICLES[index];
              return (
                <li key={meta.slug}>
                  <Link href={localePath(`/insights/${meta.slug}`)}>
                    <span className={styles.insightImage}><Image src={meta.coverSmall} alt="" fill sizes="(max-width: 760px) 100vw, 300px" /></span>
                    <span className={styles.insightText}>
                      <span className={styles.chip}>{sentenceCase(article.label)}</span>
                      <h3>{article.title}</h3>
                      <span className={styles.insightMeta}>{article.readTime} <Arrow /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
