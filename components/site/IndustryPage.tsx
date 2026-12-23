import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { CASE_LIBRARY } from "@/lib/case-studies";
import { toCaseCard } from "@/lib/case-cards";
import { FullPhoto, StickyExpertise, type ExpertiseItem } from "./ScrollSections";
import { SectionedPage } from "./SideNav";
import { CaseCards, DarkPanel, Faqs, LinkRows, Section, SplitHero, TextCards, type TextCardItem } from "./modules";
import page from "./page.module.css";

export type IndustryPageProps = {
  label: string;
  title: string;
  body: string;
  image: string;
  overview: { title: string; lead: string };
  help?: { title: string; items: readonly TextCardItem[]; numbered?: boolean };
  /** Extra sections between the solutions and the questions, each with its side-menu label. */
  extra?: { id: string; label: string; title: string; lead?: string; content?: ReactNode }[];
  /** Full-width photograph with a timeline beside it; takes the place of `help`. */
  expertise?: { title: string; image: string; items: readonly ExpertiseItem[] };
  /** Full-width photograph with one message. */
  photo?: { image: string; title: string; body?: string; cta?: { href: string; label: string } };
  dark?: { title: string; body: ReactNode; cta?: { href: string; label: string }; image?: string };
  faqs?: readonly { q: string; a: string }[];
  resources?: readonly { label: string; href: string }[];
  cases: readonly string[];
};

/** Shared layout for every /industries page. */
export function IndustryPage({ label, title, body, image, overview, help, extra = [], expertise, photo, dark, faqs, resources, cases }: IndustryPageProps) {
  const sections = [
    { id: "overview", label: "Overview" },
    ...(help ? [{ id: "how-we-help", label: "How we help" }] : []),
    ...extra.map(({ id, label: name }) => ({ id, label: name })),
    ...(faqs ? [{ id: "faq", label: "FAQ" }] : []),
    ...(resources ? [{ id: "resources", label: "Resources" }] : []),
  ];
  return (
    <>
      <main className={page.page}>
        <SplitHero label={label} title={title} body={body} cta={{ href: "/en/contact", label: "Discuss your project" }} image={image} />
        {expertise ? <StickyExpertise id="how-we-help" {...expertise} /> : null}
        <SectionedPage sections={sections}>
          <Section id="overview" title={overview.title} lead={overview.lead} />
          {help ? <Section id="how-we-help" title={help.title}><TextCards items={help.items} numbered={help.numbered} /></Section> : null}
          {dark ? <DarkPanel {...dark} /> : null}
          {extra.map((s) => <Section key={s.id} id={s.id} title={s.title} lead={s.lead}>{s.content}</Section>)}
          {faqs ? <Section id="faq" title="Common questions"><Faqs items={faqs} /></Section> : null}
          {resources ? <Section id="resources" title="Resources"><LinkRows items={resources} /></Section> : null}
        </SectionedPage>
        {photo ? <FullPhoto {...photo} /> : null}
        <CaseCards items={cases.flatMap((id) => CASE_LIBRARY.filter((c) => c.id === id).map(toCaseCard))} />
      </main>
      <SiteFooter />
    </>
  );
}
