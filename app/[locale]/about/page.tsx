import { pageMetadata } from "@/lib/i18n/server";
import { JsonLd } from "@/components/JsonLd";
import { en } from "@/lib/i18n/dict-en";
import { SITE_URL } from "@/lib/seo";
import { ORGANIZATION_ID, breadcrumbNode, graph } from "@/lib/structured-data";
import { AboutContent } from "./about-content";

export const generateMetadata = pageMetadata("/about", {
  title: "About Deview: Custom Software Development Team",
  description:
    "A custom software development company with 15+ years of enterprise delivery: product, AI/ML, data and cloud engineering and enterprise platforms, with offices in Stuttgart, Vancouver, Edinburgh and Hong Kong.",
});

export default function AboutPage() {
  const url = `${SITE_URL}/en/about`;
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "AboutPage", "@id": url, url, name: "About Deview", mainEntity: { "@id": ORGANIZATION_ID } },
          {
            "@type": "Organization",
            "@id": ORGANIZATION_ID,
            name: "Deview",
            url: `${SITE_URL}/`,
            employee: en.aboutPage.team.members.map((person) => ({ "@type": "Person", name: person.name, jobTitle: person.role })),
          },
          breadcrumbNode({ name: "Deview", url: `${SITE_URL}/en` }, { name: "About Deview", url }),
        )}
      />
      <AboutContent />
    </>
  );
}
