import { pageMetadata } from "@/lib/i18n/server";
import type { ReactNode } from "react";

export const generateMetadata = pageMetadata("/faq", {
  title: "FAQ | Deview",
  description:
    "Questions we answer before every engagement: process, data and security, AI performance and reliability, and what happens after deployment.",
});

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children;
}
