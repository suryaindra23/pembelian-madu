import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supplier Madu Multiflora Premium | Minimal Order 25kg",
  description:
    "Supplier madu multiflora premium untuk reseller, maklon, dan industri. Minimal order 25kg, supply stabil, dan dukungan custom kemasan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
