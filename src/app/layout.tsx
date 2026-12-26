import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import ScrollRevealObserver from "@/components/layout/ScrollRevealObserver";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://poasolarconcept.com"),
  title: {
    default: "POA Solar Concept | Unlimited Power Supply",
    template: "%s | POA Solar Concept",
  },
  description: "Solar installation, equipment and support for homes and businesses. Explore practical solar solutions with POA Solar Concept.",
  icons: {
    icon: "/images/poa-solar-logo.png",
    shortcut: "/images/poa-solar-logo.png",
    apple: "/images/poa-solar-logo.png",
  },
  openGraph: {
    title: "POA Solar Concept | Unlimited Power Supply",
    description: "Smart solar for homes and businesses across Nigeria.",
    siteName: "POA Solar Concept",
    locale: "en_NG",
    type: "website",
    images: [{ url: "/images/hero-solar.jpg", alt: "Rooftop solar installation at sunset" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#120D0A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <ScrollRevealObserver />
        {children}
      </body>
    </html>
  );
}
