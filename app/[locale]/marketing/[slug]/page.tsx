import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MarketingContact } from "@/components/marketing/MarketingContact";
import { MarketingFaq } from "@/components/marketing/MarketingFaq";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import styles from "@/components/marketing/marketing.module.css";
import Link from "@/components/SiteLink";
import { MARKETING_MENU, MARKETING_PATH } from "@/lib/marketing";
import { marketingFonts } from "@/lib/marketing-fonts";
import { MARKETING_PAGES, getMarketingPage, marketingPagePath } from "@/lib/marketing-pages";
import { SITE_URL, withSocialMetadata } from "@/lib/seo";
import { breadcrumbNode, faqNode, graph, marketingNode, MARKETING_ID } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MARKETING_PAGES.map(({ slug }) => ({ slug }));

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#000000" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getMarketingPage((await params).slug);
  if (!page) return { robots: { index: false, follow: false } };
  return withSocialMetadata({
    title: page.title,
    description: page.description,
    alternates: { canonical: `${SITE_URL}/en${marketingPagePath(page.slug)}` },
    openGraph: { siteName: "Deview Marketing" },
  });
}

export default async function MarketingServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const page = getMarketingPage(slug);
  if (!page) notFound();
  const url = `${SITE_URL}/en${marketingPagePath(slug)}`;
  const home = `/${locale}${MARKETING_PATH}`;
  const menu = MARKETING_MENU.map((item) => (item.href === "#contact" ? item : { ...item, href: `${home}${item.href}` }));
  return (
    <div lang="en" className={`${styles.brand} ${marketingFonts}`}>
      <JsonLd
        data={graph(
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: page.name,
            serviceType: page.name,
            description: page.description,
            url,
            provider: { "@id": MARKETING_ID },
          },
          marketingNode,
          faqNode(url, page.faq),
          breadcrumbNode(
            { name: "Deview", url: `${SITE_URL}/en` },
            { name: "Deview Marketing", url: `${SITE_URL}/en${MARKETING_PATH}` },
            { name: page.name, url },
          ),
        )}
      />
      <div className={styles.lines} aria-hidden="true"><span /><span /><span /><span /></div>
      <MarketingHeader menu={menu} />
      <main data-still="">
        <section className={styles.hero}>
          <p className={styles.kicker}><Link href={`/en${MARKETING_PATH}`}>Deview Marketing</Link> / {page.name}</p>
          <h1>{page.h1}</h1>
          <div className={styles.heroLinks}><a href="#contact" className={styles.heroCta}>Start a project</a></div>
          <p className={styles.lead}>{page.lead}</p>
        </section>

        <section className={styles.section} aria-labelledby="includes-title">
          <h2 id="includes-title" className={styles.heading}>What you get</h2>
          <ul className={styles.facts}>
            {page.includes.map((item) => <li key={item.name}><h3>{item.name}</h3><p>{item.line}</p></li>)}
          </ul>
          {page.example ? <p className={styles.example}>{page.example.text} <Link href={page.example.href}>{page.example.label}</Link></p> : null}
        </section>

        <section className={styles.section} aria-labelledby="fit-title">
          <h2 id="fit-title" className={styles.heading}>When companies call us</h2>
          <ul className={styles.facts}>
            {page.fit.map((item) => <li key={item.name}><h3>{item.name}</h3><p>{item.line}</p></li>)}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="steps-title">
          <h2 id="steps-title" className={styles.heading}>How it works</h2>
          <ol className={styles.facts}>
            {page.steps.map((step) => <li key={step.name}><h3>{step.name}</h3><p>{step.line}</p></li>)}
          </ol>
        </section>

        <MarketingFaq items={page.faq} />

        <nav className={styles.section} aria-labelledby="more-title">
          <h2 id="more-title" className={styles.heading}>More from Deview Marketing</h2>
          <ul className={styles.more}>
            {MARKETING_PAGES.filter((other) => other.slug !== slug).map((other) => <li key={other.slug}><Link href={`/en${marketingPagePath(other.slug)}`}>{other.name}</Link></li>)}
          </ul>
        </nav>

        <MarketingContact topic={`Deview Marketing: ${page.name}`} />
      </main>
      <MarketingFooter />
    </div>
  );
}
