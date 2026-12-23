/**
 * One SEO landing page per service at /services/<slug>. Each page owns one keyword group
 * (see docs in .claude/seo/deview-seo-strategy.md): the main term sits in the title, the
 * description, the H1 and the first paragraph, and related terms appear in the section
 * headings and FAQs in normal sentences. Facts only from the site: no prices, no durations,
 * no invented clients.
 */

export type ServicePage = {
  /** Matches SERVICE_LINES[].id, so the visuals and offerings are reused. */
  serviceId: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  /** Technologies named on the page (all listed on /stack or in case studies). */
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    serviceId: "product-engineering",
    slug: "custom-software-development",
    seoTitle: "Custom Enterprise Software Development | Deview",
    seoDescription:
      "Custom enterprise software development for financial and industrial companies: platforms, customer portals, modernization and API integration. You own the code.",
    h1: "Custom enterprise software development",
    intro: "Web platforms, portals and mobile apps built around how your business runs. You own the code.",
    stack: ["Next.js", "Node.js", "Flutter", "PostgreSQL", "Supabase", "Docker", "Salesforce"],
    faqs: [
      {
        q: "Who owns the code of the custom software you build?",
        a: "You do. The code and data stay yours, and the system runs in your own cloud account.",
      },
      {
        q: "Can you modernise a legacy application instead of replacing it?",
        a: "Yes. We start with the parts that limit you most and move them across step by step.",
      },
      {
        q: "Do you build mobile apps as well as web platforms?",
        a: "Yes. The AgroPlatforma field app, for example, is built with Flutter.",
      },
      {
        q: "Which countries do you work in?",
        a: "Our offices are in Stuttgart, Vancouver, Edinburgh and Hong Kong. We work with clients across Europe, North America and Asia-Pacific.",
      },
    ],
  },
  {
    serviceId: "ai-ml",
    slug: "ai-development",
    seoTitle: "Enterprise LLM Development & Private AI Services | Deview",
    seoDescription:
      "Enterprise LLM development and private AI services: official Minima AI (mnma.ai) distributor, secure assistants, RAG, AI agents, document AI and production-evaluated models.",
    h1: "Enterprise LLM development",
    intro: "Assistants, search and AI agents that work with your company's own data, in your own environment.",
    stack: ["Minima AI (mnma.ai)", "Anthropic Claude", "OpenAI", "Google Gemini", "Llama", "Mistral", "Vertex AI", "pgvector", "LangChain"],
    faqs: [
      {
        q: "What is your partnership with Minima AI (mnma.ai)?",
        a: "We are an official distribution partner. We license, deploy and integrate Minima's model compression, so open models run in your own environment on up to 4× fewer GPUs.",
      },
      {
        q: "Which AI models do you work with?",
        a: "Claude, OpenAI, Gemini, Llama and Mistral. We choose per project on accuracy, cost and where your data may go.",
      },
      {
        q: "How do you keep our data safe when using LLMs?",
        a: "Models run through private endpoints or inside your cloud. Your data is not used to train public models, and access is logged.",
      },
      {
        q: "Can AI decide things on its own?",
        a: "Only where you allow it. For decisions with consequences, the AI prepares the work and your people approve it.",
      },
    ],
  },
  {
    serviceId: "data-engineering",
    slug: "data-engineering",
    seoTitle: "Data Engineering Services: Pipelines, Data Warehouses & BI | Deview",
    seoDescription:
      "Data engineering services: data pipelines and ETL, data warehouses, Power BI, Tableau and Looker dashboards, and automated reporting for financial and industrial companies.",
    h1: "Data engineering and analytics",
    intro: "Data pipelines, dashboards and reports your managers can trust.",
    stack: ["PostgreSQL", "SQL databases", "Power BI", "Tableau", "Looker", "Docker"],
    faqs: [
      {
        q: "Can you work with the BI tool we already have?",
        a: "Yes. We build on Power BI, Tableau and Looker, or set up one if you have none.",
      },
      {
        q: "Do you replace our existing systems?",
        a: "No. Data pipelines read from the systems you already run, with read-only access where operations demand it.",
      },
      {
        q: "How do you make sure the numbers are right?",
        a: "Data quality checks run before anything reaches a report, and every figure can be traced back to its source.",
      },
    ],
  },
  {
    serviceId: "cloud-devops",
    slug: "cloud-devops",
    seoTitle: "Cloud, DevOps & Cloud Security Services | Deview",
    seoDescription:
      "Cloud and DevOps engineering on AWS, Google Cloud and Azure: cloud architecture and migration, CI/CD and Kubernetes, monitoring, and cloud security with GDPR, PDPO, HKMA and MAS TRM compliance.",
    h1: "Cloud, DevOps and cloud security",
    intro: "Cloud infrastructure on AWS, Google Cloud and Azure, with DevOps and security built in.",
    stack: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "Kubernetes", "Vercel", "Supabase"],
    faqs: [
      {
        q: "Which cloud providers do you work with?",
        a: "AWS, Google Cloud and Microsoft Azure, plus private and hybrid cloud for regulated companies.",
      },
      {
        q: "Whose cloud account does the system run in?",
        a: "Yours. Every system we deliver runs in the client’s own cloud environment.",
      },
      {
        q: "Do you secure AI systems as well as infrastructure?",
        a: "Yes, including private models, protection against data leaks and audit trails.",
      },
    ],
  },
  {
    serviceId: "enterprise-platforms",
    slug: "enterprise-platforms",
    seoTitle: "Enterprise Platform Development & CRM/ERP Integration | Deview",
    seoDescription:
      "Enterprise platform development and CRM/ERP integration services across Salesforce, HubSpot, SAP, Oracle, Microsoft 365 and custom API integration layers.",
    h1: "Enterprise platform development",
    intro: "Salesforce, CRM and ERP systems extended, and connected to your own software.",
    stack: ["Salesforce", "HubSpot", "SAP", "Oracle", "Microsoft 365", "SharePoint", "REST APIs"],
    faqs: [
      {
        q: "Can you build inside our existing Salesforce org?",
        a: "Yes. We extend the org you already have rather than starting a new one.",
      },
      {
        q: "Which ERP systems can you integrate?",
        a: "SAP and Oracle ERP, plus accounting and operational systems through their APIs or database connections.",
      },
      {
        q: "Will the integration break when a platform updates?",
        a: "Integrations are built on supported APIs, tested and monitored, so changes are caught before they reach your users.",
      },
    ],
  },
];

export const servicePagePath = (slug: string) => `/services/${slug}`;

export function servicePageFor(serviceId: string) {
  return SERVICE_PAGES.find((page) => page.serviceId === serviceId);
}
