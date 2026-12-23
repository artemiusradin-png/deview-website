import { IndustryPage } from "@/components/site/IndustryPage";
import { T } from "@/lib/i18n/locale-context";
import { en } from "@/lib/i18n/dict-en";

export function LegalContent() {
  const t = en.legalPage;
  return (
    <IndustryPage
      label="Legal services"
      title="Less searching. More legal work."
      body="Software and AI for contract review, legal research, drafting and matter knowledge."
      image="/images/stock/justice-scales-900.webp"
      overview={{ title: "Built for complex documents and privileged files", lead: t.introP2 }}
      help={{ title: "What we automate for legal teams", numbered: true, items: t.useCases.map(({ title, body }) => ({ title, body })) }}
      dark={{ title: "The lawyer stays responsible for the advice", body: <p><T>The system finds, extracts and drafts, and shows its sources. Your approval workflow stays in place before anything leaves the firm.</T></p> }}
      faqs={t.objections}
      cases={["covenant-desk", "senior-care-documentation", "jetfans"]}
    />
  );
}
