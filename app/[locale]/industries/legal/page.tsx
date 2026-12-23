import { pageMetadata } from "@/lib/i18n/server";
import { LegalContent } from "./legal-content";

export const generateMetadata = pageMetadata("/industries/legal", {
  title: "AI for Legal Operations | Deview",
  description:
    "AI automation for legal and professional services teams: contract review, document processing, research, and internal knowledge management.",
});

export default function LegalPage() {
  return <LegalContent />;
}
