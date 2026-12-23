import { pageMetadata } from "@/lib/i18n/server";
import Link from "@/components/SiteLink";
import { IndustryPage } from "@/components/site/IndustryPage";
import { T } from "@/lib/i18n/locale-context";
import { TextCards } from "@/components/site/modules";
import { OIL_GAS_HUB_PATH, OIL_GAS_PAGES_UPDATED } from "@/lib/oil-gas/hub";
import { ENERGY_EXPERTISE } from "@/lib/energy";
import { getAllRegions } from "@/lib/oil-gas/regions";
import { getAllMarkets } from "@/lib/oil-gas/markets";
import styles from "./oil-gas.module.css";

const SITE_URL = "https://deviewai.com";
const canonicalUrl = `${SITE_URL}${OIL_GAS_HUB_PATH}`;
const seoTitle = "Oil & Gas Planning, Control & Reporting Software | Deview";
const seoDescription = "Digital oilfield, planning, engineering data and reporting systems for international oil and gas operations.";

export const generateMetadata = pageMetadata("/industries/oil-and-gas", {
  title: seoTitle,
  description: seoDescription,
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: canonicalUrl,
  name: seoTitle,
  description: seoDescription,
  dateModified: OIL_GAS_PAGES_UPDATED,
};

export default function OilAndGasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <IndustryPage
        label="Oil & gas"
        title="Make the field legible to the whole operation"
        body="Digital oilfield systems, engineering data and project controls for teams that need one connected record inside their own data boundary."
        image="/images/site/case-enerquest.webp"
        overview={{
          title: "One operating picture, no loose ends",
          lead: "Deview DOF connects the plan, the engineering record and daily field reality without weakening the data boundary around critical operations.",
        }}
        expertise={{ title: "Our energy sector technology expertise", image: "/images/site/refinery.webp", items: ENERGY_EXPERTISE }}
        dark={{
          title: "EnerQuest Energy: a pilot for Nigerian asset teams",
          body: <p><T>Production, equipment and exceptions in one upstream operating view.</T></p>,
          cta: { href: "/en/case-studies/enerquest", label: "Read the pilot" },
          image: "/images/site/case-enerquest.webp",
        }}
        extra={[
          {
            id: "regional-hubs",
            label: "Regions",
            title: "Five regional hubs",
            content: <TextCards items={getAllRegions().map((region) => ({ title: region.name, body: region.title, href: `${OIL_GAS_HUB_PATH}/regions/${region.slug}` }))} />,
          },
          {
            id: "markets",
            label: "Markets",
            title: "Energy markets we cover",
            content: (
              <ul className={styles.markets}>
                {getAllMarkets().map((market) => (
                  <li key={market.slug}><Link href={`${OIL_GAS_HUB_PATH}/markets/${market.slug}`}><T>{market.name}</T></Link></li>
                ))}
              </ul>
            ),
          },
        ]}
        cases={["enerquest", "jetfans", "agroplatforma"]}
      />
    </>
  );
}
