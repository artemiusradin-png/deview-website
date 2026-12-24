import { MARKETING_PATH } from "@/lib/marketing";

/** One page per Deview Marketing service, at /en/marketing/<slug>. English only. */
export type MarketingPage = {
  slug: string;
  /** Title of the matching group in MARKETING_SERVICES, which links here. */
  group: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  includes: { name: string; line: string }[];
  steps: { name: string; line: string }[];
  /** When companies need this service, in the words they would use. */
  fit: { name: string; line: string }[];
  /** Real work only. */
  example?: { text: string; href: string; label: string };
  faq: { q: string; a: string }[];
};

export const MARKETING_PAGES: MarketingPage[] = [
  {
    slug: "brand-storytelling",
    group: "Story",
    name: "Brand storytelling",
    title: "B2B Brand Storytelling for Technical Companies | Deview Marketing",
    description: "B2B storytelling, positioning, brand identity and copywriting for companies with a product that is hard to explain. By Deview Marketing.",
    h1: "One story your whole company can tell",
    lead: "Deview Marketing does brand storytelling for companies with a product that is hard to explain. We work out who you are for, why they should pick you and how to say it. The result is a story your website, your sales team and your films can all use.",
    includes: [
      { name: "Positioning", line: "Who you serve, what you replace and why you are the better choice." },
      { name: "Message", line: "One main sentence, and the three or four points that support it." },
      { name: "Brand identity", line: "Name, logo, colours, type and tone of voice, with rules people can follow." },
      { name: "Copywriting", line: "Finished words for your website, presentations, ads and proposals." },
    ],
    steps: [
      { name: "Listen", line: "We talk to you, your team and, where you agree, your customers." },
      { name: "Compare", line: "We read what your competitors say and find what nobody is saying." },
      { name: "Write", line: "You get the story in plain words and choose the direction." },
      { name: "Apply", line: "We put it on the pages, slides and posts people see first." },
    ],
    fit: [
      { name: "People ask what you do", line: "Your product is good, but it takes too long to explain." },
      { name: "Everyone tells it differently", line: "Sales, the website and the founder each describe another company." },
      { name: "You look like your competitors", line: "Buyers compare on price because they see no other difference." },
      { name: "You are entering a new market", line: "What works at home does not mean the same thing abroad." },
    ],
    faq: [
      { q: "What is B2B brand storytelling?", a: "It is one clear account of who a business helps, what problem it removes and why it does that better than others. Every page, presentation and film then tells that same account, so buyers remember it and can repeat it to the people who approve the purchase." },
      { q: "Do we need a new logo?", a: "Often not. If the story is unclear, a new logo will not fix it. We start with the message and change the identity only where it gets in the way." },
      { q: "Can you work with our existing brand guidelines?", a: "Yes. We write inside the rules you have and tell you where they hold the message back." },
      { q: "Do you write for technical products?", a: "Yes. Deview is a software engineering company, so the people who write can ask engineers what the product really does." },
    ],
  },
  {
    slug: "film-and-content",
    group: "Content",
    name: "Film and content",
    title: "Industrial & Company Films, Product Videos | Deview Marketing",
    description: "Company films, industrial and product videos, animation, photography and articles for manufacturers and technical companies. By Deview Marketing.",
    h1: "Films, photos and content people finish",
    lead: "Deview Marketing makes company films, product videos and industrial films. We plan, film, photograph and write, then cut the material for your website, social channels and sales meetings.",
    includes: [
      { name: "Company films and interviews", line: "Your people explaining what you do, in your own place." },
      { name: "Product videos and animation", line: "Machines, software and processes that are hard to show in a photo." },
      { name: "Photography", line: "People, places and products, in place of stock pictures." },
      { name: "Podcasts and articles", line: "Longer conversations, recorded, edited and cut into short clips and posts." },
    ],
    steps: [
      { name: "Plan", line: "We agree who will watch it, where, and what they should do next." },
      { name: "Script", line: "You approve the script and the shot list before anyone travels." },
      { name: "Film", line: "One visit is planned to give you a film, photos and short clips." },
      { name: "Publish", line: "You get every format you need, with subtitles and a written version." },
    ],
    fit: [
      { name: "Your product is hard to show", line: "It is large, hidden inside a building or made of software." },
      { name: "Buyers cannot visit", line: "A film lets them see the plant, the people and the process." },
      { name: "You are preparing for a trade fair", line: "One film for the stand, and short clips for before and after." },
      { name: "You use stock photos", line: "Real people and places make a company easier to trust." },
    ],
    faq: [
      { q: "What is an industrial film?", a: "A film that shows how a company makes or does something: the plant, the machines, the process and the people. Companies use it on their website, at trade fairs, in sales meetings and to recruit." },
      { q: "Can you film in a factory or on a building site?", a: "Yes. We agree access, safety rules and what must not be shown before the filming day, and you approve the film before it is published." },
      { q: "Do our people need experience on camera?", a: "No. We ask questions and keep the good answers. Nobody has to learn lines." },
      { q: "Can one filming day give us more than one video?", a: "Yes. We plan the day so the same material gives you a main film, short clips and photos for your website." },
      { q: "Why do you also write a text version of each film?", a: "Search engines and AI assistants read text far more reliably than video. A written version lets them find and quote what was said." },
    ],
  },
  {
    slug: "seo-and-geo",
    group: "Reach",
    name: "SEO and GEO",
    title: "SEO and GEO for B2B & Industrial Companies | Deview Marketing",
    description: "SEO and generative engine optimisation (GEO) for B2B and industrial companies: be found on Google and named by ChatGPT, Gemini and Perplexity.",
    h1: "Found on Google. Named by AI.",
    lead: "SEO helps people find your pages on Google. GEO, generative engine optimisation, helps AI assistants such as ChatGPT, Gemini and Perplexity understand your company and mention it in their answers. Deview Marketing does both as one job, especially for B2B and industrial companies whose buyers research long before they call.",
    includes: [
      { name: "Technical SEO", line: "Indexing, sitemaps, redirects, speed and languages, fixed in the code." },
      { name: "Search content", line: "One useful page for each question your customers search for." },
      { name: "GEO", line: "Clear facts, direct answers and structured data that AI assistants can quote." },
      { name: "Company profiles", line: "The same correct facts about you on directories, maps and social networks." },
    ],
    steps: [
      { name: "Measure", line: "We record what Google and the main AI assistants say about you today." },
      { name: "Repair", line: "We fix whatever stops your pages from being read and indexed." },
      { name: "Publish", line: "We write the missing pages and correct your profiles elsewhere." },
      { name: "Track", line: "You see searches, clicks and AI mentions, and what we will do next." },
    ],
    fit: [
      { name: "Your name finds someone else", line: "Another company with a similar name appears above you." },
      { name: "AI gets your facts wrong", line: "Assistants give an old address, an old product or the wrong owner." },
      { name: "You are on page three", line: "Google shows your pages, but nobody scrolls that far." },
      { name: "You are launching a new website", line: "The old rankings have to move to the new addresses." },
    ],
    example: { text: "Nextair makes ventilation blocks for apartment buildings. Search results and AI answers often showed the wrong details about the company, so Deview works on one correct description across its websites, structured data and directories.", href: "/en/case-studies/nextair", label: "Read the Nextair case study" },
    faq: [
      { q: "What is the difference between SEO and GEO?", a: "SEO aims for a place in a list of search results. GEO aims for a mention inside an answer written by an AI assistant. Both need pages that can be crawled, clear facts and other websites that confirm them." },
      { q: "How do we get our company mentioned by ChatGPT?", a: "Publish clear facts about who you are, what you do and for whom, on pages AI crawlers can read. Answer the questions buyers ask in plain sentences. Then make sure directories, partners and trade media say the same. AI assistants rely on sources that agree with each other." },
      { q: "How long does SEO take?", a: "It depends on your competition and on how strong the website is today. Searches for your own name usually move first. Competitive terms take longer, so we start with the pages that are already close to page one." },
      { q: "Can you guarantee first place on Google?", a: "No, and nobody can. Google decides the order. We can fix what holds you back, publish what is missing and show you the results as they are." },
      { q: "Do you change our website yourselves?", a: "Yes. Deview builds software, so the same team can change the code. We can also work with your developers." },
    ],
  },
  {
    slug: "web-design",
    group: "Customers",
    name: "Web design",
    title: "B2B Web Design & Multilingual Websites | Deview Marketing",
    description: "B2B web design for technical and industrial companies: fast multilingual websites and landing pages, ready for Google and AI search. By Deview Marketing.",
    h1: "Websites that bring enquiries",
    lead: "Deview Marketing designs, writes and builds B2B websites and landing pages, especially for technical and industrial companies. They load fast, work on every phone, speak your customers' languages and make it easy to get in touch.",
    includes: [
      { name: "Company websites", line: "Design, copy, photos and code from one team." },
      { name: "Landing pages", line: "One page, one offer and one next step for each campaign." },
      { name: "Several languages", line: "Each language on its own address, so people can find it in search." },
      { name: "Email and analytics", line: "Follow-up emails, and reports on which work brings enquiries." },
    ],
    steps: [
      { name: "Structure", line: "We decide which pages you need and what each one has to do." },
      { name: "Design", line: "You see real pages with your own words, on desktop and phone." },
      { name: "Build", line: "We build, test and connect forms, email and analytics." },
      { name: "Launch", line: "We redirect the old addresses and submit the new site to search engines." },
    ],
    fit: [
      { name: "Visitors leave without writing", line: "They cannot see what you offer or what to do next." },
      { name: "You sell in several countries", line: "Each market needs its own language and its own search results." },
      { name: "Your catalogue is hard to use", line: "Products, data sheets and enquiries belong in one place." },
      { name: "Only one person can change the site", line: "Your team should be able to update it without waiting." },
    ],
    example: { text: "We built the website of Covenant Desk, a lending platform for banks.", href: "/en/case-studies/covenant-desk", label: "Read the Covenant Desk case study" },
    faq: [
      { q: "How should a multilingual website be built for Google?", a: "Give every language its own address and link the versions to each other with hreflang tags, so Google shows each visitor the right one. The text should be written for each market, because people in different countries search with different words." },
      { q: "Will we lose our Google rankings with a new website?", a: "The risk is real when old addresses disappear. We list every page that gets visits and redirect it to its new address at launch." },
      { q: "Who owns the website?", a: "You do: the code, the design and the content." },
      { q: "Can the website connect to our CRM or ERP?", a: "Yes. Deview's software team builds those integrations." },
    ],
  },
];

export const marketingPagePath = (slug: string) => `${MARKETING_PATH}/${slug}`;
export const getMarketingPage = (slug: string) => MARKETING_PAGES.find((page) => page.slug === slug);
