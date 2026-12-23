import { IndustryPage } from "@/components/site/IndustryPage";
import { T } from "@/lib/i18n/locale-context";
import { en } from "@/lib/i18n/dict-en";

export function InsuranceContent() {
  const t = en.insurancePage;
  return (
    <IndustryPage
      label="Insurance"
      title="Less admin. Better insurance."
      body="Software and AI for claims intake, policy questions, compliance reporting and customer service."
      image="/images/stock/document-pen-900.webp"
      overview={{ title: "Built for claims volume, compliance and sensitive data", lead: t.subtitleP2 }}
      help={{ title: "What we automate for insurance teams", numbered: true, items: t.useCases.map(({ title, body }) => ({ title, body })) }}
      dark={{ title: "Your adjusters make the decisions", body: <p><T>AI handles intake, extraction and routing. Anything it is unsure about goes to a person, and every action is logged.</T></p> }}
      faqs={t.objections}
      cases={["covenant-desk", "senior-care-documentation", "jetfans"]}
    />
  );
}
