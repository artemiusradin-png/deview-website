import { SERVICE_LINES } from "@/lib/workflow-offers";
import { servicePageFor, servicePagePath } from "@/lib/service-pages";

/** Navigation data shared by the header mega menu, the homepage and the footer. */
export const NAV_SERVICES = SERVICE_LINES.map((line) => {
  const page = servicePageFor(line.id);
  return {
    id: line.id,
    name: line.name,
    title: line.title,
    href: page ? servicePagePath(page.slug) : `/services#${line.id}`,
    items: line.offerings ?? line.builds.map((name) => ({ name, line: "" })),
  };
});

/** Deview Marketing is presented as its own branch, with its own pages and look. */
export const NAV_MARKETING = {
  id: "marketing",
  name: "Deview Marketing",
  title: "Our marketing branch: stories, films, content and reach.",
  href: "/marketing",
  items: [
    { name: "Storytelling", line: "The one story your whole company can tell." },
    { name: "Content and filming", line: "Films, photos, posts and articles." },
    { name: "SEO and GEO", line: "Found on Google and quoted in AI answers." },
    { name: "Social media and ads", line: "Channels and campaigns, planned and run." },
    { name: "Web design", line: "Fast websites in several languages." },
  ],
};
export const NAV_ALL_SERVICES = [...NAV_SERVICES, NAV_MARKETING];

export type NavIndustry = {
  id: string;
  name: string;
  line: string;
  points: [string, string];
  href: string;
  image: string;
};

export const NAV_INDUSTRIES: NavIndustry[] = [
  {
    id: "lending",
    name: "Lending & finance",
    line: "Loan management, borrower portals and credit workflows.",
    points: ["Run every loan from enquiry to final repayment", "Keep one borrower record across companies"],
    href: "/industries/lending",
    image: "/images/site/hong-kong-harbour.webp",
  },
  {
    id: "oil-and-gas",
    name: "Oil & gas",
    line: "Planning, engineering data and field reporting.",
    points: ["See plan, actuals and exceptions together", "Keep field data inside your own boundary"],
    href: "/industries/oil-and-gas",
    image: "/images/site/refinery.webp",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    line: "Field apps, dealer platforms and AI diagnostics.",
    points: ["Go from field diagnosis to a drafted quote", "Connect field visits, stock and CRM"],
    href: "/solutions/agriculture-software",
    image: "/images/site/fields.webp",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & HVAC",
    line: "Selection, quoting, maintenance and quality systems.",
    points: ["Turn technical inquiries into draft quotes", "Connect production, ERP and CRM"],
    href: "/solutions/manufacturing-software",
    image: "/images/site/rooftop-ventilation.webp",
  },
  {
    id: "banking",
    name: "Banking & payments",
    line: "Core integration, portals, data and compliance.",
    points: ["Build around the core you already run", "Give auditors a complete trail"],
    href: "/solutions/banking-and-payments",
    image: "/images/stock/finance-calculator-1200.webp",
  },
  {
    id: "insurance",
    name: "Insurance",
    line: "Claims, underwriting support and policy documents.",
    points: ["Read and route claims documents", "Keep decisions with your underwriters"],
    href: "/industries/insurance",
    image: "/images/stock/document-pen-900.webp",
  },
  {
    id: "legal",
    name: "Legal services",
    line: "Document review, research and matter workflows.",
    points: ["Search past work with sources attached", "Keep privileged files in your environment"],
    href: "/industries/legal",
    image: "/images/stock/justice-scales-900.webp",
  },
];

export const NAV_COMPANY = [
  { name: "About Deview", line: "Who we are, the team and our offices.", href: "/about", image: "/images/stock/team-meeting-900.webp" },
  { name: "How we work", line: "Scope, design, build, deploy and support.", href: "/how-we-work", image: "/images/stock/whiteboard-plan-800.webp" },
  { name: "Tech stack", line: "The tools we build with.", href: "/stack", image: "/images/stock/code-review-800.webp" },
  { name: "FAQ", line: "What clients ask before they start.", href: "/faq", image: "/images/stock/desk-notebook-900.webp" },
];
