// Public HOS-era identity only. Do not modify the Final Frontier archive's brand.ts.
export const publicBrand = {
  siteName: "Mythadis Labs",
  masthead: "MYTHADIS LABS",
  company: "MYTHADIS LIMITED, IRELAND",
  category: "Household intelligence",
  tagline: "Your home should understand your world.",
  mission: "Your home. Your privacy. Our responsibility.",
  hos: "Observe. Understand. Assist.",
  wire: "Know more. Make better decisions.",
  beforeYouBuy: "Know first.",
  lab: "Build. Test. Learn.",
  palette: { paper: "#F3E5BD", ink: "#15110E", mustard: "#E2B547", signal: "#B93A2B", teal: "#356E70", green: "#7BD389" },
} as const;

export function publicSocialCard(path: string) {
  if (path.startsWith("/before-you-buy/")) return { path: "/brand/before-you-buy-social.png", alt: "Before You Buy — Know first. Retailer, product, privacy and support." };
  if (path.startsWith("/wire/")) return { path: "/brand/wire-social.png", alt: "The Wire — Know more. Make better decisions. Technology and consumer news from Mythadis Labs." };
  if (path.startsWith("/hos/")) return { path: "/brand/hos-social.png", alt: "HOS — Home Operating System. Observe. Understand. Assist. In research and development." };
  return { path: "/mythadis-social-card.png", alt: "Mythadis Labs — Household intelligence. Your home should understand your world." };
}
