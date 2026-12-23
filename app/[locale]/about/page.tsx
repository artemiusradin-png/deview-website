import { pageMetadata } from "@/lib/i18n/server";
import { AboutContent } from "./about-content";

export const generateMetadata = pageMetadata("/about", {
  title: "About Deview: Custom Software Development Team",
  description:
    "A custom software development company with 15+ years of enterprise delivery: product, AI/ML, data and cloud engineering and enterprise platforms, with offices in Stuttgart, Vancouver, Edinburgh and Hong Kong.",
});

export default function AboutPage() {
  return <AboutContent />;
}
