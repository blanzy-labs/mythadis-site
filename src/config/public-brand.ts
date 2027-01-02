// Public HOS-era identity only. Do not modify the Final Frontier archive's brand.ts.
export const publicBrand = {
  siteName: "Mythadis Labs",
  masthead: "MYTHADIS LABS",
  company: "MYTHADIS LIMITED, IRELAND",
  category: "Household intelligence",
  tagline: "A home that looks after you.",
  appliance: "Mythadis One",
  pro: "Mythadis Pro",
  app: "Mythadis Home",
  assurance: "Auxilium",
  publication: "Nexus",
  mission: "Your home. Your privacy. Our responsibility.",
  hos: "Observe. Understand. Assist.",
  nexus: "Know more. Make better decisions.",
  wire: "Know more. Make better decisions.", // legacy internal alias
  beforeYouBuy: "Know first.",
  lab: "Build. Test. Learn.",
  palette: { paper: "#F3E5BD", ink: "#15110E", mustard: "#E2B547", signal: "#B93A2B", teal: "#356E70", green: "#7BD389" },
} as const;

export function publicSocialCard(path: string) {
  if (path.startsWith("/before-you-buy/")) return { path: "/brand/nexus-before-you-buy-social.png", alt: "Before You Buy — Know first. Retailer, product, privacy and support." };
  if (path.startsWith("/wire/")) return { path: "/brand/nexus-social.png", alt: "Nexus — Know more. Make better decisions. Technology and consumer news from Mythadis Labs." };
  if (path.startsWith("/hos/")) return { path: "/brand/mythadis-one-social.png", alt: "Mythadis One — powered by HOS. A home that looks after you. In research and development." };
  return { path: "/brand/mythadis-2027-social.png", alt: "Mythadis Labs — Household intelligence. A home that looks after you." };
}
