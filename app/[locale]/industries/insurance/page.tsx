import { pageMetadata } from "@/lib/i18n/server";
import { InsuranceContent } from "./insurance-content";

export const generateMetadata = pageMetadata("/industries/insurance", {
  title: "AI for Insurance Operations | Deview",
  description:
    "AI automation for insurance operations teams: claims processing, policy document handling, customer support, and compliance reporting.",
});

export default function InsurancePage() {
  return <InsuranceContent />;
}
