import { Nunito_Sans, Outfit, Work_Sans } from "next/font/google";

// Brand rule: only these three families, no fallback families.
// Fonts are self-hosted at build time and preloaded, so the swap is near-instant.
export const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
  fallback: [],
  adjustFontFallback: false,
});

export const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
  preload: true,
  fallback: [],
  adjustFontFallback: false,
});

export const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
  preload: true,
  fallback: [],
  adjustFontFallback: false,
});
