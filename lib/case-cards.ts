import { CASE_LIBRARY, type CaseLibraryEntry } from "@/lib/case-studies";
import type { CaseCardData } from "@/components/site/modules";

/** Clean photographs and product shots used on case cards and case heroes, by case slug. */
const CASE_IMAGES: Record<string, string> = {
  agroplatforma: "/images/site/harvest.webp",
  "covenant-desk": "/images/home/covenant-desk-devices.webp",
  "senior-care-documentation": "/images/site/swiss-town.webp",
  jetfans: "/images/site/ventilation-fan.webp",
  nextair: "/images/site/case-nextair.webp",
  storepilot: "/images/site/case-storepilot.webp",
  fizkultura: "/images/site/case-fizkultura.webp",
  enerquest: "/images/site/case-enerquest.webp",
  "lms-grand-finance": "/images/site/case-grand-finance.webp",
};

export const caseImage = (id: string, fallback?: string) => CASE_IMAGES[id] ?? fallback ?? "/images/site/hong-kong-harbour.webp";

export const toCaseCard = (entry: CaseLibraryEntry): CaseCardData => ({
  href: entry.href,
  company: entry.company,
  headline: entry.headline,
  image: caseImage(entry.id, entry.image),
  tag: entry.industry,
});

export const caseCards = (...ids: string[]): CaseCardData[] =>
  ids.flatMap((id) => CASE_LIBRARY.filter((entry) => entry.id === id).map(toCaseCard));
