import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { FeatureRows } from "@/components/site/FeatureRows";
import { FullPhoto } from "@/components/site/ScrollSections";
import { CaseCards, Chips, Faqs, PhotoHero } from "@/components/site/modules";
import { Arrow } from "@/components/site/ui";
import page from "@/components/site/page.module.css";
import { caseCards } from "@/lib/case-cards";
import { T } from "@/lib/i18n/locale-context";
import { getTx, localizedMetadata } from "@/lib/i18n/server";
import { SERVICE_VISUALS } from "@/lib/service-visuals";
import { SERVICE_PAGES, servicePagePath } from "@/lib/service-pages";
import { LEGAL_ENTITY } from "@/lib/site-contact";
import { SOLUTION_PAGES, hubFor, solutionPath, type SolutionVertical } from "@/lib/solutions";
import { SERVICE_LINES } from "@/lib/workflow-offers";
import styles from "./service-page.module.css";

const SITE_URL = "https://deviewai.com";

/** Order of the industry columns in "Solutions by industry". */
const SOLUTION_VERTICALS: SolutionVertical[] = [
  "banking",
  "oil-gas",
  "manufacturing",
  "agriculture",
  "cross-industry",
];

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

function pageFor(slug: string) {
  const service = SERVICE_PAGES.find((p) => p.slug === slug);
  const line = service && SERVICE_LINES.find((l) => l.id === service.serviceId);
  return service && line ? { service, line } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = pageFor(slug);
  if (!found) return { robots: { index: false, follow: false } };
  return localizedMetadata(locale, servicePagePath(slug), { title: found.service.seoTitle, description: found.service.seoDescription });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const found = pageFor(slug);
  if (!found) notFound();
  const tx = getTx(locale);
  const { service, line } = found;

  const url = `${SITE_URL}/${locale}${servicePagePath(service.slug)}`;
  const solutionGroups = SOLUTION_VERTICALS.map((vertical) => ({
    hub: hubFor(vertical),
    pages: SOLUTION_PAGES.filter((s) => s.serviceId === line.id && s.vertical === vertical),
  })).filter((group) => group.hub?.published && group.pages.length > 0);

  const visuals = SERVICE_VISUALS[line.id];
  const offerings = line.offerings?.map((o) => o.name) ?? line.builds;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: tx(service.seoTitle),
        description: tx(service.seoDescription),
        inLanguage: locale === "zh-hk" ? "zh-HK" : locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Deview", item: `${SITE_URL}/${locale}` },
          { "@type": "ListItem", position: 2, name: tx("Services"), item: `${SITE_URL}/${locale}/services` },
          { "@type": "ListItem", position: 3, name: tx(service.h1), item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: tx(service.h1),
        serviceType: tx(line.name),
        description: tx(service.intro),
        url,
        provider: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Deview",
          legalName: LEGAL_ENTITY.name.toUpperCase(),
        },
        areaServed: ["Hong Kong", "Asia-Pacific", "Europe", "North America"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: tx(line.name),
          itemListElement: offerings.map(
            (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: tx(name) } }),
          ),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: tx(f.q),
          acceptedAnswer: { "@type": "Answer", text: tx(f.a) },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className={page.page}>
        <PhotoHero
          label={<nav aria-label={tx("Breadcrumb")}><Link href="/en/services"><T>Services</T></Link> / <span aria-current="page"><T>{line.name}</T></span></nav>}
          title={service.h1}
          body={service.intro}
          cta={{ href: "/en/contact", label: "Tell us what you need built" }}
          image={visuals.image}
        />

        <FeatureRows items={visuals.features} />

        <FullPhoto image={visuals.story.image} title={visuals.story.title} body={visuals.story.body} cta={{ href: visuals.story.href, label: "View case study" }} />

        <section className={styles.details} aria-label={tx("Details")}>
          <div>
            <h2><T>What is included</T></h2>
            <ul className={styles.included}>{offerings.map((name) => <li key={name}><T>{name}</T></li>)}</ul>
            <h3><T>Technologies</T></h3>
            <Chips items={service.stack} />
            {service.slug === "ai-development" ? (
              <a href="https://mnma.ai" target="_blank" rel="noopener noreferrer" className={styles.partner}>
                <T>Official Minima AI (mnma.ai) distribution partner</T> <Arrow /><span className="sr-only"> (<T>opens in a new tab</T>)</span>
              </a>
            ) : null}
          </div>
          <div id="faq">
            <h2><T>Common questions</T></h2>
            <Faqs items={service.faqs} />
          </div>
        </section>

        {solutionGroups.length ? (
          <section id="solutions" className={styles.solutions} aria-labelledby="solutions-title">
            <h2 id="solutions-title"><T>Solutions by industry</T></h2>
            <div>
              {solutionGroups.map(({ hub, pages }) => (
                <details key={hub!.slug}>
                  <summary><T>{hub!.navLabel}</T><span>{pages.length}</span></summary>
                  <ul>
                    <li><Link href={`/en${solutionPath(hub!.slug)}`}><T>Overview</T></Link></li>
                    {pages.map((solution) => (
                      <li key={solution.slug}><Link href={`/en${solutionPath(solution.slug)}`}><T>{solution.h1}</T></Link></li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <CaseCards items={caseCards(...visuals.cases)} />
      </main>
      <SiteFooter />
    </>
  );
}
