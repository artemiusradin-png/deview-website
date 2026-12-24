import { withSocialMetadata } from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/SiteFrame";
import { AttributionCapture } from "@/components/analytics/AttributionCapture";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import { DeProvider } from "@/lib/i18n/provider-de";
import { ZhHkProvider } from "@/lib/i18n/provider-zh-hk";
import { LOCALES, LOCALE_INFO, isLocale } from "@/lib/i18n/routing";
import "../globals.css";
import "../editorial.css";
import { FaviconTheme } from "../favicon-theme";
import { archivo, clashDisplay, newsreader, satoshi } from "../site-fonts";

export const metadata: Metadata = withSocialMetadata({
  metadataBase: new URL("https://deviewai.com"),
  title: "Deview | Custom Software Development Company: AI, Data & Cloud",
  description:
    "Custom software development for financial and industrial companies: digital product engineering, AI/ML engineering, data engineering, cloud and DevOps, and enterprise platforms, from a team with 15+ years of enterprise delivery.",
  /** Search Console ownership for the https://deviewai.com/ URL-prefix property. Removing it un-verifies the site. */
  verification: { google: "SQp0k0tERoRnCl3ZnDc1Z4ypLXfYr7DIy8SeJe6Kdlk" },
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = (
    <SiteFrame>
      <AttributionCapture />
      {children}
      <ConsentBanner />
    </SiteFrame>
  );
  return (
    <html
      lang={LOCALE_INFO[locale].tag}
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${archivo.variable} ${newsreader.variable} ${clashDisplay.variable} ${satoshi.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text)]">
        <FaviconTheme />
        {locale === "de" ? <DeProvider>{page}</DeProvider> : locale === "zh-hk" ? <ZhHkProvider>{page}</ZhHkProvider> : <LocaleProvider locale="en">{page}</LocaleProvider>}
      </body>
    </html>
  );
}
