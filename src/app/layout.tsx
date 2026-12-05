import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "POA Solar Concept | Unlimited Power Supply",
    template: "%s | POA Solar Concept",
  },
  description: "Solar installation, equipment and support for homes and businesses. Explore practical solar solutions with POA Solar Concept.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
