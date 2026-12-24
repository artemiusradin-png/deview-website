import type { Metadata } from "next";
import { AttributionCapture } from "@/components/analytics/AttributionCapture";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import { frMarketing } from "@/lib/i18n/strings/fr-marketing";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";
import "../editorial.css";
import { FaviconTheme } from "../favicon-theme";
import { archivo, newsreader } from "../site-fonts";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

/** Frame for the few French pages. French is not a site language: shared parts link to the English pages. */
export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light" data-scroll-behavior="smooth" className={`h-full antialiased ${archivo.variable} ${newsreader.variable}`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text)]">
        <FaviconTheme />
        <LocaleProvider locale="en" strings={frMarketing}>
          <AttributionCapture />
          {children}
          <ConsentBanner />
        </LocaleProvider>
      </body>
    </html>
  );
}
