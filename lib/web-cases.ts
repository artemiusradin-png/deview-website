/** Leave `href` out for a site that is not online. */
export type WebCase = { name: string; line: string; image: string; href?: string };

/** Websites shown on /services/web and the homepage. Add new ones here: a 1920×1280 screenshot is enough. */
export const WEB_CASES: WebCase[] = [
  { name: "Jetfans", line: "Car-park ventilation, explained for designers and developers.", image: "/images/services/web-jetfans-en.webp", href: "https://www.jetfans.eu/eastern-europe/" },
  // Our own concept, not commissioned by the winery: keep saying so until they sign.
  { name: "Ancient Hill", line: "Design concept for an estate winery in Kelowna, Canada.", image: "/images/services/web-ancient-hill-2.webp" },
];
