import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseCards, DarkPanel, SplitHero } from "@/components/site/modules";
import page from "@/components/site/page.module.css";
import { Arrow } from "@/components/site/ui";
import { caseCards, caseImage } from "@/lib/case-cards";
import { LENDING_PROJECTS, PRODUCTION_CASES, getProductionCase } from "@/lib/case-studies";
import { getTx, localizedMetadata } from "@/lib/i18n/server";
import { translateDeep } from "@/lib/i18n/translate";
import { en } from "@/lib/i18n/dict-en";
import styles from "./case-page.module.css";

/** Case studies shown at the foot of each one. */
const RELATED: Record<string, string[]> = {
  agroplatforma: ["storepilot", "jetfans", "enerquest"],
  "covenant-desk": ["senior-care-documentation", "agroplatforma", "enerquest"],
  "senior-care-documentation": ["covenant-desk", "fizkultura", "agroplatforma"],
  storepilot: ["fizkultura", "agroplatforma", "jetfans"],
  jetfans: ["nextair", "covenant-desk", "enerquest"],
  nextair: ["jetfans", "storepilot", "agroplatforma"],
  fizkultura: ["storepilot", "senior-care-documentation", "covenant-desk"],
  enerquest: ["jetfans", "covenant-desk", "agroplatforma"],
};

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTION_CASES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProductionCase(slug);
  if (!project) return { robots: { index: false, follow: false } };
  const tx = getTx(locale);
  return localizedMetadata(locale, `/case-studies/${project.slug}`, {
    title: `${tx(project.company)} ${tx("Case Study")} | Deview`,
    description: project.content.headline,
    openGraph: { title: tx(project.content.headline), description: tx(project.content.solution), url: `/${locale}/case-studies/${project.slug}`, type: "article" },
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  const found = getProductionCase(slug);
  if (!found) notFound();
  const tx = getTx(locale);
  // Everything the page shows is translated here; paths and slugs have no translation and pass through.
  const project = translateDeep(found, tx);
  const c = project.content;
  const image = caseImage(project.slug, project.image);
  return (
    <>
      <main className={page.page}>
        <SplitHero
          label={<Link href="/en/case-studies">← {tx("All case studies")}</Link>}
          title={c.headline.replace(/^[^:]+: /, "").replace(/^./, (letter) => letter.toUpperCase())}
          image={image}
          fit={project.slug === "storepilot" ? "contain" : "cover"}
        >
          <div className={styles.client}>
            {project.logo && project.logo.width >= 80 ? (
              <Image src={project.logo.src} alt={project.logo.alt} width={project.logo.width} height={project.logo.height} unoptimized />
            ) : (
              <strong>{project.company}</strong>
            )}
          </div>
          {c.outcomes ? (
            <dl className={styles.results} aria-label={tx("Key results")}>
              {c.outcomes.slice(0, 2).map((o) => <div key={o.label}><dt>{o.label}</dt><dd>{o.metric}</dd></div>)}
            </dl>
          ) : null}
        </SplitHero>

        <section className={styles.summary} aria-labelledby="summary-title">
          <div>
            <h2 id="summary-title">{tx("Summary")}</h2>
            <p>{c.solution}</p>
            {c.website ? (
              <a href={c.website.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {c.website.label.replace(" →", "")} <Arrow /><span className="sr-only"> ({tx("opens in a new tab")})</span>
              </a>
            ) : null}
            {project.slug === "nextair" ? (
              <Link href="/en/marketing/seo-and-geo" className={styles.link}>{tx("How we do SEO and GEO")} <Arrow /></Link>
            ) : null}
          </div>
          <dl className={styles.meta}>
            <div><dt>{tx("Client")}</dt><dd>{project.company}</dd></div>
            <div><dt>{tx("Industry")}</dt><dd>{project.industry}</dd></div>
            <div><dt>{tx("Project")}</dt><dd>{c.service}</dd></div>
            <div><dt>{tx("Services")}</dt><dd><ul>{project.services.map((name) => <li key={name}>{name}</li>)}</ul></dd></div>
          </dl>
        </section>

        {c.quote ? (
          <figure className={styles.quote}>
            <blockquote>{c.quote}</blockquote>
            <figcaption>{c.quoteRole}</figcaption>
          </figure>
        ) : null}

        <section className={styles.situation} aria-labelledby="situation-title">
          <div className={styles.inner}>
            <div>
              <h2 id="situation-title">{tx("The situation")}</h2>
              <p>{c.challenge}</p>
            </div>
            {project.video ? (
              <video controls preload="metadata" playsInline muted loop poster={project.image} aria-label={`${project.company}: ${tx("project film")}`}>
                <source src={project.video} type="video/mp4" />
              </video>
            ) : (
              <div className={styles.drawing}><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 1000px) 100vw, 600px" /></div>
            )}
          </div>
        </section>

        {c.capabilities ? (
          <section className={styles.solution} aria-labelledby="solution-title">
            <h2 id="solution-title">{locale === "en" ? (c.solutionLabel ?? en.caseStudiesPage.solutionLabel).replace(/ [A-Z](?=[a-z])/g, (m) => m.toLowerCase()) : tx(c.solutionLabel ?? en.caseStudiesPage.solutionLabel)}</h2>
            <ol>
              {c.capabilities.map((item, index) => (
                <li key={item.name}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.name}</h3><p>{item.body}</p></li>
              ))}
            </ol>
          </section>
        ) : null}

        {project.gallery ? (
          <section className={styles.gallery} aria-labelledby="gallery-title">
            <h2 id="gallery-title">{tx("How the work looks")}</h2>
            <ul>
              {project.gallery.map((shot) => (
                <li key={shot.src}><figure><span><Image src={shot.src} alt="" fill sizes="(max-width: 700px) 100vw, 600px" /></span><figcaption>{shot.alt}</figcaption></figure></li>
              ))}
            </ul>
          </section>
        ) : null}

        {c.outcomes ? (
          <section className={styles.outcomes} aria-labelledby="results-title">
            <h2 id="results-title">{tx("The result")}</h2>
            <dl>{c.outcomes.map((o) => <div key={o.label}><dt>{o.label}</dt><dd>{o.metric}</dd></div>)}</dl>
            {c.outcomesNote ? <p>{c.outcomesNote}</p> : null}
          </section>
        ) : null}

        {project.slug === "covenant-desk" ? (
          <div className={styles.panel}>
            <DarkPanel
              title="In production with five Hong Kong lenders"
              body={
                <>
                  <p>{tx("Covenant Desk is the AI lending system for mid-sized and enterprise banks, and for lending companies with 50 or more staff, across Asia.")} <a href="https://covenantdesk.hk/">covenantdesk.hk</a></p>
                  <ul className={styles.lenders}>
                    {LENDING_PROJECTS.map((lender) => <li key={lender.slug}>{lender.name}{lender.nameZh ? <span lang="zh-HK"> {lender.nameZh}</span> : null}</li>)}
                  </ul>
                </>
              }
              cta={{ href: "/en/resources/loan-management-system-checklist", label: "Get the free lending system checklist" }}
            />
          </div>
        ) : null}

        <CaseCards items={caseCards(...RELATED[project.slug])} />
      </main>
      <SiteFooter />
    </>
  );
}
