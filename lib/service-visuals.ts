import type { Feature } from "@/components/site/FeatureRows";

type Visuals = {
  /** Card and hero photograph. */
  image: string;
  features: Feature[];
  /** The full-width project that closes the page. */
  story: { image: string; title: string; body: string; href: string };
  cases: string[];
};

const AGRO = "/en/case-studies/agroplatforma";

/** What each service page shows. One idea per picture, one sentence per idea. */
export const SERVICE_VISUALS: Record<string, Visuals> = {
  "product-engineering": {
    image: "/images/home/services-architecture.webp",
    features: [
      { title: "Web and mobile apps", body: "One app for the whole field team, with AI agents and quoting built in.", from: "AgroPlatforma", visual: { kind: "phone", src: "/images/services/app-agents.webp", alt: "AgroPlatforma mobile app with its three AI agents" } },
      { title: "Portals people log in to every day", body: "Managers, staff and customers work from the same live record.", from: "Covenant Desk", visual: { kind: "screen", src: "/images/home/covenant-desk-devices.webp", alt: "Covenant Desk lending portal on several devices" } },
      { title: "Old systems, moved safely", body: "We replace ageing applications step by step while the business keeps running.", visual: { kind: "diagram", spec: { type: "flow", steps: ["Map the old system", "Build the new module", "Run both in parallel", "Switch over"] } } },
    ],
    story: { image: "/images/site/harvest.webp", title: "Field diagnosis to draft quote in under 30 seconds", body: "AgroPlatforma puts three AI agents in one mobile app and Salesforce.", href: AGRO },
    cases: ["covenant-desk", "agroplatforma", "jetfans"],
  },
  "ai-ml": {
    image: "/images/stock/circuit-board-1200.webp",
    features: [
      { title: "Assistants that know your data", body: "Your team asks in plain language and gets answers from live company records.", from: "Covenant Desk", visual: { kind: "screen", src: "/images/cases/covenant-desk/ask-coven.webp", alt: "Ask Coven, the AI assistant in Covenant Desk" } },
      { title: "Agents that finish the task", body: "A photo of a sick crop becomes a diagnosis, a product choice and a draft quote.", from: "AgroPlatforma", visual: { kind: "phone", src: "/images/services/app-diagnosis.webp", alt: "Crop photo being analysed in the AgroPlatforma app" } },
      { title: "Private models on fewer GPUs", body: "As an official Minima AI partner, we run open models inside your own environment on up to 4× fewer GPUs.", visual: { kind: "diagram", spec: { type: "boundary", label: "Your environment", inside: ["Your documents", "Private model", "Access control", "Audit log"], outside: "No data leaves" } } },
    ],
    story: { image: "/images/site/swiss-town.webp", title: "74% less documentation time on every nursing shift", body: "A Swiss senior-care provider turns spoken German and French notes into structured records.", href: "/en/case-studies/senior-care-documentation" },
    cases: ["agroplatforma", "senior-care-documentation", "storepilot"],
  },
  "data-engineering": {
    image: "/images/stock/laptop-analytics-1200.webp",
    features: [
      { title: "One reliable flow of data", body: "Figures from every system are collected, checked and kept in one place.", visual: { kind: "diagram", spec: { type: "flow", steps: ["Your systems", "Quality checks", "Data warehouse", "Dashboards and reports"] } } },
      { title: "Dashboards that show the problem first", body: "Sales, stock and problem regions on one screen, updated live.", from: "AgroPlatforma", visual: { kind: "phone", src: "/images/services/app-analytics.webp", alt: "Vendor analytics dashboard in the AgroPlatforma app" } },
      { title: "Reports that build themselves", body: "Weekly reports arrive finished. Your team reviews and sends.", from: "AgroPlatforma", visual: { kind: "phone", src: "/images/services/app-report.webp", alt: "AI-written vendor report in the AgroPlatforma app" } },
    ],
    story: { image: "/images/site/case-enerquest.webp", title: "Production, equipment and exceptions in one workspace", body: "A production management pilot for EnerQuest Energy's asset teams in Nigeria.", href: "/en/case-studies/enerquest" },
    cases: ["fizkultura", "enerquest", "storepilot"],
  },
  "cloud-devops": {
    image: "/images/stock/earth-network-1200.webp",
    features: [
      { title: "Your cloud, your boundary", body: "We build on AWS, Google Cloud or Azure, inside your own account.", visual: { kind: "diagram", spec: { type: "boundary", label: "Your cloud account", inside: ["Applications", "Databases", "AI models", "Backups"], outside: "Only approved access" } } },
      { title: "Releases that are routine", body: "Every change is tested and deployed through the same automated pipeline.", visual: { kind: "diagram", spec: { type: "flow", steps: ["Code review", "Automated tests", "Staging", "Live"] } } },
      { title: "Problems found before users notice", body: "Monitoring, logs and alerts run from the first day.", visual: { kind: "diagram", spec: { type: "chart", label: "System load", note: "Alert sent to the team" } } },
    ],
    story: { image: "/images/site/hong-kong-harbour.webp", title: "Five lenders, one platform, separate data", body: "Each lender on Covenant Desk has its own users, permissions and records.", href: "/en/case-studies/covenant-desk" },
    cases: ["covenant-desk", "enerquest", "senior-care-documentation"],
  },
  "enterprise-platforms": {
    image: "/images/stock/dashboard-laptop-900.webp",
    features: [
      { title: "Quoting inside Salesforce", body: "A customer request becomes a structured proposal in the CRM you already use.", from: "AgroPlatforma", visual: { kind: "phone", src: "/images/services/app-quote.webp", alt: "Proposal generated for Salesforce in the AgroPlatforma app" } },
      { title: "Every system on the same record", body: "CRM, ERP and your own software connected, so data is entered once.", visual: { kind: "diagram", spec: { type: "hub", center: "Integration layer", around: ["Salesforce", "SAP", "HubSpot", "Oracle", "Microsoft 365", "Your software"] } } },
      { title: "Documents straight into your CRM", body: "Enquiries and attachments are read, checked and filed for the right team.", from: "Jetfans", visual: { kind: "diagram", spec: { type: "flow", steps: ["Enquiry arrives", "Document is read", "Person checks", "CRM record created"] } } },
    ],
    story: { image: "/images/site/rooftop-ventilation.webp", title: "Technical enquiries captured, read and filed in one CRM", body: "Document reading and a custom CRM for Jetfans' regional teams.", href: "/en/case-studies/jetfans" },
    cases: ["agroplatforma", "jetfans", "enerquest"],
  },
};
