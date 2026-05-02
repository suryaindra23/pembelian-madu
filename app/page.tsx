import Link from "next/link";
import { CTAButton } from "@/components/cta-button";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { InquiryForm } from "@/components/inquiry-form";
import { SectionCard } from "@/components/section-card";

const keunggulan = [
  "Madu asli & teruji",
  "Bisa custom kemasan",
  "Supply stabil",
  "Harga grosir",
];

const targetMarket = ["Reseller", "Brand owner", "Industri F&B", "Herbal & kesehatan"];

export default function HomePage() {
  return (
    <main>
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <p className="font-bold text-honey-900">Madu Multiflora B2B</p>
          <nav className="hidden gap-6 text-sm md:flex">
            <Link href="/produk">Produk</Link>
            <Link href="/keunggulan">Keunggulan</Link>
            <Link href="/harga">Harga</Link>
            <Link href="/kontak">Kontak</Link>
          </nav>
          <CTAButton href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20konsultasi%20madu%20multiflora%20minimal%2025kg" className="px-4 py-2 text-sm">
            Konsultasi Sekarang
          </CTAButton>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="inline-block rounded-full bg-honey-100 px-3 py-1 text-xs font-semibold text-honey-900">Minimal order 25kg</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Supplier Madu Multiflora Premium Skala Besar</h1>
          <p className="mt-4 text-lg text-honey-700">Minimal order 25kg, cocok untuk reseller, maklon, dan industri</p>
          <CTAButton href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20konsultasi%20madu%20multiflora%20minimal%2025kg" className="mt-8">
            Konsultasi Sekarang
          </CTAButton>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-honey-100 to-white p-8">
          <h2 className="text-xl font-semibold">Kenapa pilih kami?</h2>
          <div className="mt-4 grid gap-3">
            {keunggulan.map((item) => (
              <div key={item} className="rounded-xl bg-white p-4 shadow-sm">✓ {item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold">Target Market</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {targetMarket.map((item) => (
            <SectionCard key={item} title={item} description={`Solusi supply madu multiflora B2B untuk ${item.toLowerCase()}.`} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10" id="kontak">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Siap diskusi kebutuhan supply Anda?</h2>
            <p className="mt-3 text-honey-700">Hubungi tim kami via WhatsApp atau kirim form inquiry untuk penawaran terbaik berdasarkan volume dan spesifikasi.</p>
            <CTAButton href="https://wa.me/6281234567890?text=Halo%20saya%20mau%20minta%20penawaran%20madu%20multiflora%20bulk" className="mt-6">
              Chat WhatsApp
            </CTAButton>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer className="mt-16 border-t bg-white py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">Alamat</h3>
            <p className="text-sm text-honey-700">Jl. Contoh Industri No. 88, Jakarta</p>
          </div>
          <div>
            <h3 className="font-semibold">Kontak</h3>
            <p className="text-sm text-honey-700">+62 812-3456-7890</p>
            <p className="text-sm text-honey-700">sales@madumultiflora.co.id</p>
          </div>
          <div>
            <h3 className="font-semibold">Sosial Media</h3>
            <p className="text-sm text-honey-700">Instagram | LinkedIn | TikTok</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </main>
  );
}
