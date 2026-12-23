import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";
import { pageMetadata } from "@/lib/i18n/server";
import { LEGAL_ENTITY, SITE_INQUIRY_EMAIL } from "@/lib/site-contact";
import { HomeContent } from "./home-content";

export const generateMetadata = pageMetadata("", {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
});

const SITE_URL = "https://deviewai.com";

/** Tells search engines who Deview is, so brand searches resolve to one clear entity. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Deview",
      legalName: LEGAL_ENTITY.name.toUpperCase(),
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Hong Kong Companies Registry",
        value: LEGAL_ENTITY.registryNumber,
      },
      url: SITE_URL,
      email: SITE_INQUIRY_EMAIL,
      description:
        "Custom software development company for financial and industrial companies: digital product engineering, AI/ML engineering, data engineering, cloud and DevOps, and enterprise platforms, with 15+ years of enterprise delivery.",
      address: {
        "@type": "PostalAddress",
        streetAddress: LEGAL_ENTITY.streetAddress,
        addressLocality: LEGAL_ENTITY.addressLocality,
        addressRegion: LEGAL_ENTITY.addressRegion,
        addressCountry: LEGAL_ENTITY.addressCountry,
      },
      sameAs: ["https://www.linkedin.com/company/115044062"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Deview",
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeContent
        heroVideoSrc="/video/deview-industries.mp4"
        heroVideoPoster="/video/deview-industries-poster.jpg"
      />
    </>
  );
}
