import { SiteFooter } from "@/components/SiteFooter";
import { FeatureRows, type Feature } from "@/components/site/FeatureRows";
import { WebCases } from "@/components/site/WebCases";
import { SplitHero, TextCards } from "@/components/site/modules";
import page from "@/components/site/page.module.css";
import { SectionHead } from "@/components/site/ui";
import { pageMetadata } from "@/lib/i18n/server";

export const generateMetadata = pageMetadata("/services/web", {
  title: "Deview Web: Web Design, Websites, SEO & Marketing | Deview",
  description: "Web design, website development, SEO and marketing for companies that want more enquiries from their website.",
});

const FEATURES: Feature[] = [
  { title: "Web design", body: "A clear structure, good copy and a look that fits your company.", from: "Jetfans", visual: { kind: "screen", src: "/images/services/web-jetfans-en.webp", alt: "Homepage of the Jetfans website" } },
  { title: "Websites", body: "Fast on every phone, in several languages, and easy for your team to edit.", from: "Covenant Desk", visual: { kind: "screen", src: "/images/services/web-covenant-desk.webp", alt: "Homepage of the Covenant Desk website" } },
  { title: "SEO", body: "We make your pages easy to find on Google and to quote in AI answers.", visual: { kind: "diagram", spec: { type: "search", query: "Your customer's question", results: ["Your website", "Another result", "Another result, further down"] } } },
  { title: "Marketing", body: "Landing pages, content and campaigns, measured by the enquiries they bring.", visual: { kind: "diagram", spec: { type: "chart", label: "Enquiries from your website", note: "Measured every month" } } },
];

export default function WebPage() {
  return (
    <>
      <main className={page.page}>
        <SplitHero
          label="Deview Web"
          title="Websites that bring you customers"
          body="Web design, websites, SEO and marketing from one team."
          cta={{ href: "/en/contact", label: "Plan your website" }}
          image="/images/stock/whiteboard-plan-800.webp"
        />
        <FeatureRows items={FEATURES} />
        <section id="websites" className={page.offset} aria-labelledby="websites-title">
          <SectionHead id="websites-title" title="Our website work" />
          <WebCases />
        </section>
        <section className={page.offset} aria-labelledby="web-process-title">
          <SectionHead id="web-process-title" title="How a website project runs" />
          <TextCards
            columns={3}
            numbered
            items={[
              { title: "Plan", body: "We agree on pages, goals and content." },
              { title: "Design and build", body: "You see the real site early and comment on it." },
              { title: "Launch and grow", body: "We go live, then improve search results and enquiries." },
            ]}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
