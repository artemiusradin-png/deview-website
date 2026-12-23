import type { Testimonial } from "@/components/site/ScrollSections";

/**
 * Client quotes. Only words a named client has approved go in here, because they are published as
 * that person's own. Leave `name` out when we only know the role; never make one up.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Deview brought our loan applications, approvals and repayments into one system. Our team can see where every loan stands, and the final decision stays with us.",
    role: "Owner",
    company: "Grand Finance",
    image: "/images/site/hong-kong-harbour.webp",
    logo: { src: "/client-logos/grand-finance-white.png", width: 149, height: 47 },
  },
  {
    quote:
      "What stood out most about working with Deview was their ability to connect data and AI with real business outcomes. Rather than focusing on models for their own sake, they consistently asked the right question: how will this improvement translate into revenue and value for merchants?",
    name: "Mike Gavura",
    role: "CTO",
    company: "StorePilotAI",
    image: "/images/stock/laptop-analytics-1200.webp",
    logo: { src: "/client-logos/storepilot.svg", width: 168, height: 32 },
  },
];
