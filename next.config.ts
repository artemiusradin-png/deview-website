import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  env: {
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY: process.env.WEB3FORMS_ACCESS_KEY ?? "",
  },
  async redirects() {
    return [
      // The pricing page was removed; old links and search results go to the project inquiry page.
      { source: "/pricing", destination: "/en/contact", permanent: true },
      { source: "/en/pricing", destination: "/en/contact", permanent: true },
      // ROI calculator removed; old links and search results redirect to contact.
      { source: "/roi-calculator", destination: "/en/contact", permanent: true },
      { source: "/en/roi-calculator", destination: "/en/contact", permanent: true },
      // The only French page so far.
      { source: "/fr", destination: "/fr/vignerons", permanent: false },
      // Deview Web became Deview Marketing.
      { source: "/services/web", destination: "/en/marketing", permanent: true },
      { source: "/:locale(en|de|zh-hk)/services/web", destination: "/:locale/marketing", permanent: true },
      // Oil & gas project pages removed; old links and search results go to the industry page.
      ...[
        "gazprom-neft-project-scheduling-control-system",
        "tomskneft-project-management-system",
        "lukoil-engineering-engineering-data-management-system",
        "joc-vietgazprom-planning-control-system",
        "gazprom-international-planning-control-system",
        "gazprom-international-management-reporting-analytics-portal",
      ].flatMap((slug) =>
        ["", "/en"].map((prefix) => ({
          source: `${prefix}/industries/oil-and-gas/${slug}`,
          destination: "/en/industries/oil-and-gas",
          permanent: true,
        })),
      ),
    ];
  },
};

export default nextConfig;
