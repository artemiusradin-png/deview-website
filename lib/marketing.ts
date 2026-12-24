/** Everything shown on /marketing. The strings are the keys of the German and Chinese translations. */
export const MARKETING_PATH = "/marketing";

export type MarketingProject = { name: string; line: string; image: string; phoneImage: string; href?: string };

/** Full-screen projects. Add new ones here: `image` is a 1920×1280 screenshot, `phoneImage` a 975×1262 one taken on a phone. Leave `href` out if it is not online. */
export const MARKETING_PROJECTS: MarketingProject[] = [
  { name: "Jetfans", line: "Car-park ventilation, explained for designers and developers.", image: "/images/services/web-jetfans-en.webp", phoneImage: "/images/marketing/phone-jetfans.webp", href: "https://www.jetfans.eu/eastern-europe/" },
  { name: "Covenant Desk", line: "The website of a lending platform for banks.", image: "/images/services/web-covenant-desk.webp", phoneImage: "/images/marketing/phone-covenant-desk.webp", href: "https://covenantdesk.hk" },
  // Our own concept, not commissioned by the winery: keep saying so until they sign.
  { name: "Ancient Hill", line: "Design concept for an estate winery in Kelowna, Canada.", image: "/images/services/web-ancient-hill-2.webp", phoneImage: "/images/marketing/phone-ancient-hill.webp" },
];

export const MARQUEE_ROWS = [
  ["Storytelling", "Filming", "Content", "Design"],
  ["SEO", "GEO", "Social media", "Campaigns"],
];

export const MARKETING_SERVICES = [
  {
    title: "Story",
    items: [
      { name: "Brand strategy", line: "Who you are for, and why they should pick you." },
      { name: "Storytelling", line: "The one story your whole company can tell." },
      { name: "Brand identity", line: "Name, logo, colours and tone of voice." },
      { name: "Copywriting", line: "Clear words for pages, ads and presentations." },
    ],
  },
  {
    title: "Content",
    items: [
      { name: "Content creation", line: "A steady flow of posts, articles and visuals." },
      { name: "Filming", line: "Company films, interviews and product videos." },
      { name: "Photography", line: "Your people, places and products." },
      { name: "Animation", line: "Difficult products made easy to understand." },
      { name: "Podcasts", line: "Recorded, edited and cut into short clips." },
    ],
  },
  {
    title: "Reach",
    items: [
      { name: "SEO", line: "Your pages found on Google." },
      { name: "GEO", line: "Your company named in answers from ChatGPT, Gemini and Perplexity." },
      { name: "Social media", line: "Channels planned, filled and answered." },
      { name: "Paid ads", line: "Search and social campaigns with a clear budget." },
      { name: "PR", line: "Your story pitched to media and industry partners." },
    ],
  },
  {
    title: "Customers",
    items: [
      { name: "Web design", line: "Fast websites in several languages." },
      { name: "Landing pages", line: "One page, one offer, one next step." },
      { name: "Email marketing", line: "Newsletters and follow-ups people open." },
      { name: "Analytics", line: "See which work brings enquiries." },
    ],
  },
];

export const MARKETING_STARTS = [
  { title: "Tell our story", line: "A clear message, a company film and the pages to show it on.", image: "/images/marketing/film-set.webp" },
  { title: "Get us found", line: "SEO and GEO, so customers and AI assistants find you.", image: "/images/marketing/cinema.webp" },
  { title: "Keep us visible", line: "Content, social media and email, every month.", image: "/images/marketing/microphone.webp" },
];

export const MARKETING_FAQ = [
  { q: "What is Deview Marketing?", a: "Deview Marketing is the marketing branch of Deview, a custom software development company. We create stories, films, content and websites, and get them found on Google and in AI answers." },
  { q: "What does Deview Marketing do?", a: "Brand strategy and storytelling, filming and photography, content, web design, SEO and GEO, social media, paid ads and email marketing. You can take one of these or let us run them together." },
  { q: "What is GEO?", a: "GEO stands for generative engine optimisation. It helps AI assistants such as ChatGPT, Gemini and Perplexity understand your company and mention it in their answers." },
  { q: "Where does Deview Marketing work?", a: "Our offices are in Stuttgart, Vancouver, Edinburgh and Hong Kong. We work with clients across Europe, North America and Asia-Pacific." },
];

export const MARKETING_MENU = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#start", label: "Ways to start" },
  { href: "#contact", label: "Contact" },
];
