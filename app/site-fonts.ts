import { Newsreader } from "next/font/google";
import localFont from "next/font/local";

export const archivo = localFont({
  src: [
    { path: "./fonts/archivo-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/archivo-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

/** Headline face for the whole site. */
export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "300",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/** Kept for the client portal and guide pages that still name them. */
export const clashDisplay = localFont({
  src: [
    { path: "./fonts/clash-display-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/clash-display-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-display",
  display: "swap",
});

/** Display face for the landing page's large headlines (Satoshi, ITF Free Font License via Fontshare). */
export const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});
