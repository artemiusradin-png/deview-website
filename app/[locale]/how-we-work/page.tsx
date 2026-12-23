import { pageMetadata } from "@/lib/i18n/server";
import { HowWeWorkContent } from "./how-we-work-content";

export const generateMetadata = pageMetadata("/how-we-work", {
  title: "How We Work | Deview",
  description:
    "Four phases from first conversation to live deployment: how Deview scopes, builds, and hands over AI systems.",
});

export default function HowWeWorkPage() {
  return <HowWeWorkContent />;
}
