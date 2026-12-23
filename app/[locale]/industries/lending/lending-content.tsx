"use client";

import Image from "next/image";
import { IndustryPage } from "@/components/site/IndustryPage";
import { T, useLocaleContext } from "@/lib/i18n/locale-context";
import { Rows } from "@/components/site/modules";
import { LENDING_PROJECTS } from "@/lib/case-studies";
import { INDUSTRY_OFFERS } from "@/lib/workflow-offers";
import styles from "./lending.module.css";

const ARCHITECTURE = [
  { title: "One borrower record", body: "Intake, verification, facilities, repayment and collections remain connected." },
  { title: "Rules with human authority", body: "Lender policies and AI assistance speed up review; authorised staff make the decision." },
  { title: "Tenant-level permissions", body: "Each company controls roles, fields and access while sharing the same product foundation." },
  { title: "An auditable event trail", body: "Documents, changes, approvals and servicing events stay attributable and reviewable." },
];

const COMPLIANCE = [
  { label: "HKMA SPM", value: "Credit and operational risk controls" },
  { label: "Cap. 163", value: "Money Lenders Ordinance workflows" },
  { label: "PDPO", value: "Purpose-bound personal data handling" },
  { label: "MAS TRM", value: "Technology risk and access governance" },
];

const RESOURCES = [
  { label: "Loan management system checklist", href: "/en/resources/loan-management-system-checklist" },
  { label: "10 AI use cases for lending companies", href: "/en/resources/ai-guide-lending" },
  { label: "SME loan management system for banks", href: "/en/solutions/sme-loan-management-system-for-banks" },
  { label: "Credit approval workflow software", href: "/en/solutions/credit-approval-workflow-software" },
];

export function LendingContent() {
  const { tx } = useLocaleContext();
  const offer = INDUSTRY_OFFERS.find((o) => o.id === "lending")!;
  return (
    <IndustryPage
      label="Lending & finance"
      title="Turn lending operations into one clear record"
      body="Custom lending software for intake, document intelligence, credit review, servicing and reporting."
      image="/images/stock/finance-calculator-1200.webp"
      overview={{ title: offer.headline, lead: offer.summary }}
      help={{ title: "What we build for lenders", items: offer.offers.map((o) => ({ title: o.name, body: o.body })).concat({ title: offer.build.title, body: offer.build.modules.join(". ") + "." }) }}
      dark={{
        title: "Covenant Desk: 17,000+ borrower records in one view",
        body: <p><T>Our lending platform for management, staff and borrowers, sharing one permission-scoped source of truth.</T></p>,
        cta: { href: "/en/case-studies/covenant-desk", label: "View case study" },
        image: "/images/home/covenant-desk-devices.webp",
      }}
      extra={[
        {
          id: "platform",
          label: "How the platform works",
          title: "The lending lifecycle, visible",
          content: <Rows items={ARCHITECTURE.map((a) => ({ label: a.title, value: a.body }))} />,
        },
        {
          id: "lenders",
          label: "Lenders using it",
          title: "One foundation, five lender operations",
          lead: "Each lender has its own identity, workflows, permissions and portfolio view.",
          content: (
            <ul className={styles.lenders}>
              {LENDING_PROJECTS.map((lender) => (
                <li key={lender.slug} id={lender.slug}>
                  <span><Image src={lender.image} alt={tx(lender.imageAlt)} fill sizes="(max-width: 640px) 100vw, 300px" /></span>
                  <h3>{lender.name}</h3>
                  {lender.nameZh ? <p lang="zh-HK">{lender.nameZh}</p> : null}
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "compliance",
          label: "Compliance",
          title: "Controls belong inside the workflow",
          lead: "These frameworks shape access, traceability and operating controls. Your legal and compliance teams confirm what applies.",
          content: <Rows items={COMPLIANCE} />,
        },
      ]}
      resources={RESOURCES}
      photo={{ image: "/images/site/case-grand-finance.webp", title: "Every loan, one connected system", body: "In daily use at five Hong Kong lenders.", cta: { href: "/en/case-studies/covenant-desk", label: "View case study" } }}
      cases={["covenant-desk", "lms-grand-finance", "senior-care-documentation"]}
    />
  );
}
