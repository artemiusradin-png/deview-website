/** Everything shown on /fr/vignerons, the French page for wineries that our outreach links to. */
export const VIGNERONS_PATH = "/fr/vignerons";

const IMG = "/images/marketing/vignerons";

/**
 * Designs we made for real wineries on our own initiative: never call them clients until they sign.
 * `site` is the design itself, made by scripts/build-vignerons-demos.py. The pictures show until it has loaded.
 */
export const VIGNERONS_PROJECTS = [
  { name: "Fleischmann", line: "Hesse-Rhénane, Allemagne. Une famille de musiciens : on écoute la mélodie d'un vin avant de le commander.", site: "/demos/fleischmann", image: `${IMG}/fleischmann.webp`, phoneImage: `${IMG}/phone-fleischmann.webp` },
  { name: "Ancient Hill", line: "Kelowna, Canada. Une grande image et deux choix simples : venir ou commander.", site: "/demos/ancient-hill", image: `${IMG}/ancient-hill.webp`, phoneImage: `${IMG}/phone-ancient-hill.webp` },
  { name: "Balassa", line: "Tokaj, Hongrie. Un site clair et calme, qui présente les vignes parcelle par parcelle.", site: "/demos/balassa", image: `${IMG}/balassa.webp`, phoneImage: `${IMG}/phone-balassa.webp` },
  { name: "Cradle of Hills", line: "McLaren Vale, Australie. La boutique d'abord : on choisit son vin selon son goût.", site: "/demos/cradle-of-hills", image: `${IMG}/cradle-of-hills.webp`, phoneImage: `${IMG}/phone-cradle-of-hills.webp` },
];

export const VIGNERONS_MARQUEE = [
  ["Sites internet", "Films", "Photos", "Boutique"],
  ["Visites", "Dégustations", "Google", "Réseaux sociaux"],
];

export const VIGNERONS_SERVICES = [
  {
    title: "Votre site",
    items: [
      { name: "Page d'accueil", line: "Dessinée pour votre domaine, lisible sur téléphone." },
      { name: "Boutique", line: "Vos vins présentés simplement, faciles à commander." },
      { name: "Visites et dégustations", line: "Horaires, plan d'accès et demande de visite." },
      { name: "Français et anglais", line: "Pour vos clients d'ici et vos visiteurs étrangers." },
    ],
  },
  {
    title: "Film et photo",
    items: [
      { name: "Une journée chez vous", line: "Vos vignes, votre cave et les gens qui y travaillent." },
      { name: "Un court film", line: "L'histoire du domaine, pour votre page d'accueil." },
      { name: "Extraits", line: "Des formats courts pour vos réseaux sociaux." },
      { name: "Photos", line: "De vraies images de vos bouteilles et de votre domaine." },
    ],
  },
  {
    title: "Chaque mois",
    items: [
      { name: "Google", line: "Votre fiche, vos horaires et vos pages bien référencés." },
      { name: "Assistants IA", line: "Votre domaine cité par ChatGPT, Gemini et Perplexity." },
      { name: "Réseaux sociaux", line: "Des publications préparées et mises en ligne pour vous." },
      { name: "Un rapport simple", line: "Les visites et les demandes reçues grâce au site." },
    ],
  },
];

export const VIGNERONS_STEPS = [
  { title: "Vous nous écrivez", line: "Le nom de votre domaine et l'adresse de votre site suffisent.", image: "/images/marketing/typewriter.webp" },
  { title: "Nous dessinons", line: "Vous recevez votre nouvelle page d'accueil en image, par e-mail.", image: "/images/marketing/film-set.webp" },
  { title: "Vous décidez", line: "Elle vous plaît ? Nous vous donnons un prix fixe. Sinon, vous ne devez rien.", image: "/images/marketing/cinema.webp" },
];

export const VIGNERONS_FAQ = [
  { q: "La maquette est-elle vraiment gratuite ?", a: "Oui. Nous dessinons votre nouvelle page d'accueil et nous vous l'envoyons par e-mail. Si elle ne vous plaît pas, vous ne devez rien." },
  { q: "Que doit contenir le site internet d'un vigneron ?", a: "L'essentiel : qui vous êtes, vos vins, où les acheter, comment vous rendre visite et comment vous contacter. Le visiteur doit trouver vos horaires et votre adresse en quelques secondes, surtout sur son téléphone." },
  { q: "Pouvons-nous vendre notre vin en ligne ?", a: "Oui. Nous ajoutons une boutique à votre site, ou nous relions le site à la boutique que vous avez déjà." },
  { q: "Allons-nous perdre notre place sur Google avec un nouveau site ?", a: "C'est un vrai risque quand les anciennes adresses disparaissent. Nous relevons les pages visitées et nous les redirigeons vers les nouvelles le jour de la mise en ligne." },
  { q: "À qui appartient le site ?", a: "À vous : les textes, les images, le design et le code." },
  { q: "Où travaillez-vous ?", a: "Notre bureau européen le plus proche est à Stuttgart. Nous travaillons à distance et nous venons au domaine pour filmer et photographier." },
];

export const VIGNERONS_MENU = [
  { href: "#exemples", label: "Nos maquettes" },
  { href: "#services", label: "Services" },
  { href: "#etapes", label: "Comment ça marche" },
  { href: "#contact", label: "Contact" },
];
