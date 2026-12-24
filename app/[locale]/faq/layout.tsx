import { JsonLd } from "@/components/JsonLd";
import { en } from "@/lib/i18n/dict-en";
import { translateDeep } from "@/lib/i18n/translate";
import { SITE_URL } from "@/lib/seo";
import { faqNode, graph } from "@/lib/structured-data";
import { getTx, pageMetadata } from "@/lib/i18n/server";
import type { ReactNode } from "react";

export const generateMetadata = pageMetadata("/faq", {
  title: "Deview FAQ: Company, Process, Data & Security",
  description:
    "What Deview is and does, and the questions we answer before every engagement: process, data and security, AI performance and reliability, and what happens after deployment.",
});

export default async function FaqLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const items = translateDeep(en.faqPage, getTx(locale)).categories.flatMap((category) => category.items);
  return (
    <>
      <JsonLd data={graph(faqNode(`${SITE_URL}/${locale}/faq`, items))} />
      {children}
    </>
  );
}
