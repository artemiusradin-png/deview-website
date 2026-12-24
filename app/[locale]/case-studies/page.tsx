import { pageMetadata } from "@/lib/i18n/server";
import { CaseStudiesContent } from "./case-studies-content";

export const generateMetadata = pageMetadata("/case-studies", {
  title: "Deview Case Studies: Custom Software, AI & Lending Systems",
  description:
    "Deview projects across oil & gas, agriculture, lending, fintech, senior care, e-commerce, ventilation and fitness, including AI conversion improvements for EVDEV's StorePilot.",
});

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
