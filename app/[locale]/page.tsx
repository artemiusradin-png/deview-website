import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";
import { pageMetadata } from "@/lib/i18n/server";
import { ORGANIZATION, WEBSITE, graph } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { HomeContent } from "./home-content";

export const generateMetadata = pageMetadata("", {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
});

export default function HomePage() {
  return (
    <>
      {/* Tells search engines who Deview is, so brand searches resolve to one clear entity. */}
      <JsonLd data={graph(ORGANIZATION, WEBSITE)} />
      <HomeContent
        heroVideoSrc="/video/deview-industries.mp4"
        heroVideoPoster="/video/deview-industries-poster.jpg"
      />
    </>
  );
}
