import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supplier Madu Multiflora Premium | B2B Minimal 25kg",
  description:
    "Company profile & landing page supplier madu multiflora untuk reseller, brand owner, maklon, dan industri. Minimal order 25kg, supply stabil, dan custom kemasan.",
  keywords: ["madu multiflora", "supplier madu", "madu bulk", "madu 25kg", "maklon madu"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
