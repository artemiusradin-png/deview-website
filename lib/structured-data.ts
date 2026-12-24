import { SITE_URL } from "@/lib/seo";
import { LEGAL_ENTITY, OFFICES, SITE_INQUIRY_EMAIL } from "@/lib/site-contact";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const MARKETING_ID = `${SITE_URL}/#marketing`;

/** Public Deview profiles. They let search engines join our site and these pages into one company. */
export const DEVIEW_PROFILES = [
  "https://www.linkedin.com/company/deview-ai",
  "https://clutch.co/profile/deview",
  "https://www.goodfirms.co/company/deview",
  "https://www.designrush.com/agency/profile/deview",
  "https://techreviewer.co/companies/deview",
  "https://themanifest.com/company/deview",
];

const MARKETING_ORGANIZATION = {
  "@type": "Organization",
  "@id": MARKETING_ID,
  name: "Deview Marketing",
  url: `${SITE_URL}/en/marketing`,
  description: "The marketing branch of Deview: brand storytelling, filming, content, web design, SEO and GEO.",
};

/** The full company record. It lives on the homepage; other pages point to it by @id. */
export const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Deview",
  alternateName: "Deview AI",
  legalName: LEGAL_ENTITY.name.toUpperCase(),
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Hong Kong Companies Registry",
    value: LEGAL_ENTITY.registryNumber,
  },
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/deview-logo.png`, width: 512, height: 512 },
  image: `${SITE_URL}/og.png`,
  email: SITE_INQUIRY_EMAIL,
  description:
    "Custom software development company for financial and industrial companies: digital product engineering, AI/ML engineering, data engineering, cloud and DevOps, and enterprise platforms, with 15+ years of enterprise delivery.",
  disambiguatingDescription:
    "Custom software development company at deviewai.com. Not related to NAVER's DEVIEW developer conference, deview.ai or Deview Studios.",
  address: {
    "@type": "PostalAddress",
    streetAddress: LEGAL_ENTITY.streetAddress,
    addressLocality: LEGAL_ENTITY.addressLocality,
    addressRegion: LEGAL_ENTITY.addressRegion,
    addressCountry: LEGAL_ENTITY.addressCountry,
  },
  location: OFFICES.map((office) => ({ "@type": "Place", name: `Deview ${office.name}` })),
  knowsAbout: [
    "Custom software development",
    "AI and machine learning engineering",
    "Data engineering",
    "Cloud and DevOps engineering",
    "Enterprise platforms",
    "Loan management systems",
    "Oil and gas software",
  ],
  subOrganization: MARKETING_ORGANIZATION,
  sameAs: DEVIEW_PROFILES,
};

export const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Deview",
  alternateName: ["Deview AI", "deviewai.com"],
  url: `${SITE_URL}/`,
  inLanguage: ["en", "de", "zh-HK"],
  publisher: { "@id": ORGANIZATION_ID },
};

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const faqNode = (url: string, items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const breadcrumbNode = (...trail: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: step.url })),
});

/** Deview Marketing as an organisation of its own, tied to Deview. */
export const marketingNode = { ...MARKETING_ORGANIZATION, parentOrganization: { "@id": ORGANIZATION_ID, "@type": "Organization", name: "Deview", url: `${SITE_URL}/` } };
