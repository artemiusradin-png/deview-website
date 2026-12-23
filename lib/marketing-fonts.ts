import { Lora, Manrope } from "next/font/google";

/** Deview Marketing's own faces, separate from the main site. */
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mk", display: "swap", preload: false });
const lora = Lora({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-mk-serif", display: "swap", preload: false });

export const marketingFonts = `${manrope.variable} ${lora.variable}`;
