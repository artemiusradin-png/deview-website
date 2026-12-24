import { pageMetadata } from "@/lib/i18n/server";
import type { ReactNode } from "react";

export const generateMetadata = pageMetadata("/contact", {
  title: "Contact Deview | Start a Project",
  description:
    "Describe the workflow you want to automate or the cost you want to reduce: we reply with a specific, scoped recommendation.",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
