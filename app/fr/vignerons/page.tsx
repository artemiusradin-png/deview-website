import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import { MarketingContact } from "@/components/marketing/MarketingContact";
import { MarketingFaq } from "@/components/marketing/MarketingFaq";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { GrowingFilm, ProjectStage, RoundCursor } from "@/components/marketing/MarketingMotion";
import { WebsiteTour } from "@/components/marketing/WebsiteTour";
import styles from "@/components/marketing/marketing.module.css";
import { marketingFonts } from "@/lib/marketing-fonts";
import { VIGNERONS_FAQ, VIGNERONS_MARQUEE, VIGNERONS_MENU, VIGNERONS_PATH, VIGNERONS_PROJECTS, VIGNERONS_SERVICES, VIGNERONS_STEPS } from "@/lib/marketing-vignerons";
import { SITE_URL, withSocialMetadata } from "@/lib/seo";
import { SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import { breadcrumbNode, faqNode, graph, marketingNode, MARKETING_ID } from "@/lib/structured-data";

const title = "Création de site internet pour vignerons | Deview Marketing";
const description = "Création de sites internet, films et photos pour vignerons et domaines viticoles. Recevez gratuitement une maquette de votre page d'accueil.";
const url = `${SITE_URL}${VIGNERONS_PATH}`;

export const metadata: Metadata = withSocialMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    siteName: "Deview Marketing",
    locale: "fr_FR",
    images: [{ url: "/images/marketing/vignerons/og.jpg", width: 1200, height: 630, alt: "Votre vin mérite un beau site. Deview Marketing" }],
  },
});

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#000000" };

export default function VigneronsPage() {
  return (
    <div className={`${styles.brand} ${marketingFonts}`}>
      <JsonLd
        data={graph(
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: "Création de site internet pour vignerons",
            serviceType: "Création de site internet",
            description,
            url,
            audience: { "@type": "Audience", audienceType: "Vignerons et domaines viticoles" },
            provider: { "@id": MARKETING_ID },
          },
          marketingNode,
          faqNode(url, VIGNERONS_FAQ),
          breadcrumbNode({ name: "Deview", url: `${SITE_URL}/en` }, { name: "Deview Marketing", url: `${SITE_URL}/en/marketing` }, { name: "Vignerons", url }),
        )}
      />
      <div className={styles.lines} aria-hidden="true"><span /><span /><span /><span /></div>
      <MarketingHeader home={VIGNERONS_PATH} menu={VIGNERONS_MENU} />
      <main data-still="">
        <section className={styles.hero}>
          <p className={styles.kicker}>Création de sites internet, films et photos pour les vignerons</p>
          <h1>Votre vin mérite un beau site</h1>
          <div className={styles.heroLinks}>
            <a href="#contact" className={`${styles.heroCta} ${styles.button}`}>Recevoir une maquette gratuite</a>
          </div>
        </section>

        <section id="exemples" aria-labelledby="exemples-title">
          <h2 id="exemples-title" className={`${styles.heading} ${styles.projectsTitle}`}>Nos maquettes</h2>
          <ol className={styles.projects}>
            {VIGNERONS_PROJECTS.map((project, index) => (
              <ProjectStage key={project.name} eager={index === 0}>
                <div>
                  <WebsiteTour name={project.name} src={project.site} wide={project.image} tall={project.phoneImage} />
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 style={{ "--picture": `url(${project.image})` } as CSSProperties}>{project.name}</h3>
                  <p>{project.line}</p>
                </div>
              </ProjectStage>
            ))}
          </ol>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          {VIGNERONS_MARQUEE.map((row) => (
            <div key={row[0]}>
              {[0, 1, 2, 3].map((copy) => <p key={copy}>{row.map((word) => <span key={word}>{word}</span>)}</p>)}
            </div>
          ))}
        </div>

        <GrowingFilm src="/video/deview-marketing.mp4" poster="/video/deview-marketing-poster.jpg">
          <h2>Nous venons aussi filmer chez vous</h2>
          <p>Une journée au domaine, un film et des photos pour votre nouveau site.</p>
        </GrowingFilm>

        <section id="services" className={styles.section} aria-labelledby="services-title">
          <h2 id="services-title" className={styles.heading}>Ce que nous faisons</h2>
          <div className={styles.groups}>
            {VIGNERONS_SERVICES.map((group) => (
              <div key={group.title} className={styles.group}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.line}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="etapes" className={styles.section} aria-labelledby="etapes-title">
          <h2 id="etapes-title" className={styles.heading}>Vous voyez avant de décider</h2>
          <ol className={styles.starts}>
            {VIGNERONS_STEPS.map((step) => (
              <li key={step.title}>
                <a href="#contact">
                  <Image src={step.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
                  <h3>{step.title}</h3>
                  <p>{step.line}</p>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <MarketingFaq items={VIGNERONS_FAQ} />

        <MarketingContact
          title="Montrez-nous votre domaine"
          intro="Nous vous envoyons gratuitement une maquette de votre page d'accueil, sans engagement. Réponse sous 1 à 2 jours ouvrés."
          topic="Vignerons, page française"
        />
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>Deview Marketing</strong>
          <a href={`mailto:${SITE_INQUIRY_EMAIL}`}>{SITE_INQUIRY_EMAIL}</a>
          <span>Königstraße 35, 70173 Stuttgart, Allemagne</span>
        </div>
        <div>
          <Link href="/en/marketing">Deview Marketing (en anglais)</Link>
          <Link href="/en/privacy">Politique de confidentialité (en anglais)</Link>
          <span>© {new Date().getFullYear()} Deview Marketing</span>
        </div>
      </footer>
      <RoundCursor />
    </div>
  );
}
