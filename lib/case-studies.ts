import { en } from "@/lib/i18n/dict-en";

export type CaseLogo = { src: string; width: number; height: number; alt: string; /** White artwork, shown on a dark plate. */ onDark?: boolean };

/** Client logos already on the site, shown on a plate over each card's work visual. */
const COVENANT_LOGO: CaseLogo = { src: "/client-logos/covenant-desk.png", width: 1855, height: 427, alt: "Covenant Desk" };
const STOREPILOT_LOGO: CaseLogo = { src: "/client-logos/storepilot.svg", width: 168, height: 32, alt: "StorePilot AI" };
const AGRO_ARENA_LOGO: CaseLogo = { src: "/client-logos/agro-arena.svg", width: 144, height: 48, alt: "Agro Arena" };
const GRAND_FINANCE_LOGO: CaseLogo = { src: "/client-logos/grand-finance.png", width: 149, height: 47, alt: "Grand Finance" };
const JETFANS_LOGO: CaseLogo = { src: "/client-logos/jetfans-eu.png", width: 181, height: 242, alt: "Jetfans" };
const NEXTAIR_LOGO: CaseLogo = { src: "/client-logos/nextair-wide.png", width: 626, height: 160, alt: "Nextair" };
const ENERQUEST_LOGO: CaseLogo = { src: "/client-logos/enerquest.png", width: 383, height: 91, alt: "EnerQuest Energy" };
const FIZKULTURA_LOGO: CaseLogo = { src: "/client-logos/fizkultura.png", width: 118, height: 79, alt: "Fizkultura" };
const KK_CREDIT_LOGO: CaseLogo = { src: "/client-logos/kk-credit-white.png", width: 494, height: 86, alt: "KK Credit", onDark: true };
const WAH_WEI_LOGO: CaseLogo = { src: "/client-logos/wah-wei-credit-white.png", width: 390, height: 137, alt: "Wah Wei Credit", onDark: true };
const EVERY_SUCCESS_LOGO: CaseLogo = { src: "/client-logos/every-success-white.png", width: 400, height: 357, alt: "Every Success Credit", onDark: true };

/** Screens from the demo films, for the "how the work looks" gallery on project pages. */
const AGRO_GALLERY = [
  { src: "/images/cases/agroplatforma-1.jpg", alt: "One mobile app with three AI agents" },
  { src: "/images/cases/agroplatforma-2.jpg", alt: "A proposal generated and saved to Salesforce" },
  { src: "/images/cases/agroplatforma-3.jpg", alt: "Photo diagnosis of a crop disease with matching products" },
  { src: "/images/cases/agroplatforma-4.jpg", alt: "The AI agronomist answering a field question" },
];
// Borrower names, loan IDs and lender labels are blurred in the two record screens.
const PORTAL_GALLERY = [
  { src: "/images/cases/covenant-desk/ask-coven.webp", alt: "Ask Coven: staff ask about applications, clients and credit policy" },
  { src: "/images/cases/covenant-desk/intake.webp", alt: "Intake: e-mail requests become credit applications" },
  { src: "/images/cases/covenant-desk/documents.webp", alt: "Documents: every file checked and attached to the application" },
  { src: "/images/cases/covenant-desk/financials.webp", alt: "Financials: the borrower's debt schedule and debt service" },
];

/** Presentation metadata only. Full project copy remains in the English dictionary. */
export const PRODUCTION_CASES = [
  { number: "01", slug: "agroplatforma", company: "AgroPlatforma", industry: "Agriculture", services: ["AI/ML engineering", "Digital product engineering", "Enterprise platforms"], image: "/images/cases/agroplatforma-1.jpg", imageAlt: "One mobile app with three AI agents", video: "/deview-agroplatforma-demo.mp4", logo: AGRO_ARENA_LOGO, gallery: AGRO_GALLERY },
  { number: "02", slug: "covenant-desk", company: "Covenant Desk", industry: "Finance", services: ["Digital product engineering", "AI/ML engineering"], image: "/images/cases/covenant-desk/studio.webp", imageAlt: "Covenant Desk management portal on a desktop display", video: undefined, logo: COVENANT_LOGO, gallery: PORTAL_GALLERY },
  { number: "03", slug: "senior-care-documentation", company: "Swiss senior-care provider", industry: "Senior care", services: ["AI/ML engineering"], image: "/images/site/case-senior-care.webp", imageAlt: "A caregiver talking with a resident", video: undefined, logo: undefined, gallery: undefined },
  { number: "04", slug: "storepilot", company: "EVDEV · StorePilot", industry: "E-commerce", services: ["AI/ML engineering", "Data engineering", "Digital product engineering"], image: "/images/site/case-storepilot-test.webp", imageAlt: "An A/B test result in StorePilot, shown with demo data", video: undefined, logo: STOREPILOT_LOGO, gallery: undefined },
  { number: "05", slug: "jetfans", company: "Jetfans", industry: "Ventilation & HVAC", services: ["AI/ML engineering", "Digital product engineering", "Enterprise platforms"], image: "/images/cases/video-posters/jetfans-ocr-crm.jpg", imageAlt: "Jetfans and Deview inside an underground car park", video: "/video/cases/jetfans-ocr-crm.mp4", logo: JETFANS_LOGO, gallery: undefined },
  { number: "06", slug: "nextair", company: "Nextair", industry: "Ventilation & HVAC", services: ["Digital product engineering"], image: "/images/site/case-nextair-blocks.webp", imageAlt: "Nextair ventilation blocks on a delivery truck", video: undefined, logo: NEXTAIR_LOGO, gallery: undefined },
  { number: "07", slug: "fizkultura", company: "Fizkultura", industry: "Fitness", services: ["Data engineering", "AI/ML engineering"], image: "/images/site/case-fizkultura-rack.webp", imageAlt: "Dumbbells on a gym rack", video: undefined, logo: FIZKULTURA_LOGO, gallery: undefined },
  { number: "08", slug: "enerquest", company: "EnerQuest Energy", industry: "Oil & gas", services: ["AI/ML engineering", "Data engineering", "Enterprise platforms"], image: "/images/cases/video-posters/enerquest-dof.jpg", imageAlt: "EnerQuest oil field at sunrise", video: "/video/cases/enerquest-dof.mp4", logo: ENERQUEST_LOGO, gallery: undefined },
] as const;

/** Loan management systems built for five Hong Kong lenders, the tenants of the Covenant Desk portal. */
export const LENDING_PROJECTS = [
  { slug: "grand-finance", name: "Grand Finance", nameZh: "高昇財務", image: "/images/site/case-grand-finance.webp", imageAlt: "Hong Kong", logo: GRAND_FINANCE_LOGO },
  { slug: "kk-credit", name: "KK Credit", nameZh: "KK信貸", image: "/images/site/case-kk-credit.webp", imageAlt: "Hong Kong", logo: KK_CREDIT_LOGO },
  { slug: "wah-wei-credit", name: "Wah Wei Credit", nameZh: "華威信貸", image: "/images/site/case-wah-wei-credit.webp", imageAlt: "Hong Kong", logo: WAH_WEI_LOGO },
  { slug: "every-success-credit", name: "Every Success Credit", nameZh: "萬成信貸", image: "/images/site/case-every-success-credit.webp", imageAlt: "Hong Kong", logo: EVERY_SUCCESS_LOGO },
  { slug: "rich-eagle-capital", name: "Rich Eagle Capital", nameZh: "", image: "/images/site/case-rich-eagle-capital.webp", imageAlt: "Hong Kong" },
] as const;

export type CaseLibraryEntry = {
  id: string;
  href: string;
  company: string;
  industry: string;
  services: readonly string[];
  headline: string;
  searchText: string;
  image?: string;
  imageAlt?: string;
  logo?: CaseLogo;
  year?: number;
};

/** The order the library shows first; every other project follows in its usual order. */
const LIBRARY_ORDER = [
  "storepilot",
  "jetfans",
  "nextair",
  "fizkultura",
  "enerquest",
  "lms-grand-finance",
  "agroplatforma",
  "covenant-desk",
  "senior-care-documentation",
];
const libraryRank = (id: string) => {
  const rank = LIBRARY_ORDER.indexOf(id);
  return rank === -1 ? LIBRARY_ORDER.length : rank;
};

export const CASE_LIBRARY: CaseLibraryEntry[] = [
  ...PRODUCTION_CASES.map((project) => {
    const content = en.caseStudiesPage.cases.find((c) => c.number === project.number)!;
    return {
      ...project,
      id: project.slug,
      href: `/en/case-studies/${project.slug}`,
      headline: content.headline.replace(/^[^:]+: /, "").replace(/^./, (letter) => letter.toUpperCase()),
      searchText: [content.sector, content.service, content.challenge, content.solution, ...(content.capabilities?.map((c) => `${c.name} ${c.body}`) ?? [])].join(" "),
    };
  }),
  ...LENDING_PROJECTS.map((lender) => ({
    id: `lms-${lender.slug}`,
    href: "/en/case-studies/covenant-desk",
    company: lender.name,
    industry: "Finance",
    services: ["Digital product engineering"],
    headline: "Loan management system",
    image: lender.image,
    imageAlt: lender.imageAlt,
    logo: "logo" in lender ? lender.logo : undefined,
    searchText: `${lender.name} ${lender.nameZh} loan management system lending software money lender Hong Kong borrower portal repayments collections`,
  })),
].sort((a, b) => libraryRank(a.id) - libraryRank(b.id));

export const CASE_INDUSTRIES = [...new Set(CASE_LIBRARY.map((c) => c.industry))].sort();
export const CASE_SERVICES = [...new Set(CASE_LIBRARY.flatMap((c) => [...c.services]))].sort();

export function getProductionCase(slug: string) {
  const project = PRODUCTION_CASES.find((c) => c.slug === slug);
  if (!project) return undefined;
  const content = en.caseStudiesPage.cases.find((c) => c.number === project.number);
  return content ? { ...project, content } : undefined;
}
