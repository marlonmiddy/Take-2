import "./globals.css";

export const metadata = {
  title: "Thekiso Mokhele — Hybrid Photography & AI Direction",
  description: "Cape Town-based visual artist working at the intersection of lens craft and artificial intelligence. Hybrid photography, AI cinema, editorial narratives, gallery editions, and commercial direction.",
  keywords: ["Thekiso Mokhele", "hybrid photography", "AI art", "Afrofuturism", "Cape Town photographer", "South African visual artist", "Eyeris Media", "WORLDART Gallery"],
  openGraph: {
    title: "Thekiso Mokhele — Hybrid Photography & AI Direction",
    description: "Visual work at the intersection of lens craft and artificial intelligence.",
    type: "website",
    locale: "en_ZA",
  },
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#000000" };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
