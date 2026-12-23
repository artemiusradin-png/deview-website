import { SiteFooter } from "@/components/SiteFooter";
import { FullPhoto } from "@/components/site/ScrollSections";
import { ServiceCards } from "@/components/site/ServiceCards";
import { CaseCards, PhotoHero, TextCards } from "@/components/site/modules";
import page from "@/components/site/page.module.css";
import { SectionHead } from "@/components/site/ui";
import { caseCards } from "@/lib/case-cards";
import { en } from "@/lib/i18n/dict-en";
import { pageMetadata } from "@/lib/i18n/server";
import { AUTOMATION_SOLUTIONS, SERVICE_LINES } from "@/lib/workflow-offers";

export const generateMetadata = pageMetadata("/services", {
  title: "Services: Product, AI/ML, Data and Cloud Engineering | Deview",
  description:
    "Digital product engineering, AI/ML engineering, data engineering, cloud and DevOps engineering, and enterprise platforms for financial and industrial companies.",
});

export default function ServicesPage() {
  return (
    <>
      <main className={page.page}>
        <PhotoHero
          label="Services"
          title="Custom software, end to end"
          body="One senior team for product, AI, data, cloud and the web."
          cta={{ href: "/en/contact", label: "Tell us what you need built" }}
          image="/images/home/services-architecture.webp"
        />
        <section id="engineering" className={page.offset} aria-labelledby="engineering-title">
          <SectionHead id="engineering-title" title="What we do" />
          <ServiceCards />
          {SERVICE_LINES.flatMap((line) => line.aliases ?? []).map((alias) => <span key={alias} id={alias} />)}
        </section>
        <FullPhoto
          image="/images/site/fields.webp"
          title="Field diagnosis to draft quote in under 30 seconds"
          body="AgroPlatforma puts three AI agents in one mobile app and Salesforce."
          cta={{ href: "/en/case-studies/agroplatforma", label: "View case study" }}
        />
        <section id="automation" className={page.offset} aria-labelledby="automation-title">
          <SectionHead id="automation-title" title="Four things we automate in every industry" />
          <TextCards columns={2} numbered items={AUTOMATION_SOLUTIONS.map((s) => ({ id: s.id, title: s.name, body: s.body }))} />
        </section>
        <section id="services" className={page.offset} aria-labelledby="start-title">
          <SectionHead id="start-title" title="Not ready for a full build? Start small" />
          <TextCards columns={3} items={en.services.items.map((s) => ({ id: s.id, title: s.name, body: s.title }))} />
        </section>
        <CaseCards title="Our work in practice" items={caseCards("agroplatforma", "covenant-desk", "storepilot")} />
      </main>
      <SiteFooter />
    </>
  );
}
