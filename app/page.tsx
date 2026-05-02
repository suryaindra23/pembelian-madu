import Link from "next/link";
import { CTAButton } from "@/components/cta-button";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { InquiryForm } from "@/components/inquiry-form";
import { SectionCard } from "@/components/section-card";

const whatsappLink =
  "https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20madu%20multiflora%20minimal%2025kg";

const keunggulan = [
  {
    title: "Madu Asli & Teruji",
    description: "Setiap batch melewati quality control agar konsisten untuk kebutuhan B2B.",
  },
  {
    title: "MOQ Mulai 25kg",
    description: "Cocok untuk reseller, brand owner, hingga kebutuhan produksi rutin.",
  },
  {
    title: "Custom Kemasan",
    description: "Tersedia jerigen, drum, hingga private label untuk kebutuhan maklon.",
  },
  {
    title: "Supply Stabil",
    description: "Kapasitas produksi terjaga untuk order berkala dalam skala besar.",
  },
];

const proses = [
  "Seleksi bahan baku madu multiflora dari mitra peternak",
  "Pengujian awal kadar air, aroma, dan karakter rasa",
  "Proses filtrasi sesuai spesifikasi produk (raw / filtered)",
  "Pengemasan bulk dan dokumentasi batch untuk pengiriman",
];

const targetMarket = ["Reseller", "Brand Owner", "Industri F&B", "Herbal & Kesehatan"];

export default function HomePage() {
  return (
    <main className="bg-[#fffdf8]">
      <header className="sticky top-0 z-40 border-b border-honey-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <p className="text-lg font-bold text-honey-900">Madu Multiflora Supplier</p>
          <nav className="hidden items-center gap-6 text-sm text-honey-700 md:flex">
            <a href="#produk">Produk</a>
            <a href="#keunggulan">Keunggulan</a>
            <a href="#trust">Trust</a>
            <a href="#kontak">Kontak</a>
          </nav>
          <CTAButton href={whatsappLink} className="px-4 py-2 text-sm">
            Konsultasi Sekarang
          </CTAButton>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 md:grid-cols-2 md:items-center md:pt-24">
        <div>
          <p className="inline-flex rounded-full bg-honey-100 px-4 py-1 text-xs font-semibold text-honey-900">
            Supplier B2B • Minimal Order 25kg
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-honey-900 md:text-5xl">
            Supplier Madu Multiflora Premium Skala Besar
          </h1>
          <p className="mt-4 text-lg text-honey-700">
            Solusi pasokan madu multiflora untuk reseller, maklon, brand owner, dan industri. Kualitas
            stabil, layanan cepat, dan siap kirim antar kota.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href={whatsappLink}>Konsultasi Sekarang</CTAButton>
            <Link
              href="/produk"
              className="inline-flex items-center justify-center rounded-xl border border-honey-300 px-6 py-3 font-semibold text-honey-800"
            >
              Lihat Detail Produk
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-honey-100 bg-white p-7 shadow-sm">
          <p className="text-sm font-semibold text-honey-700">Kenapa banyak klien B2B pilih kami?</p>
          <div className="mt-4 space-y-3">
            {keunggulan.map((item) => (
              <div key={item.title} className="rounded-xl bg-honey-50 p-4">
                <p className="font-semibold text-honey-900">{item.title}</p>
                <p className="mt-1 text-sm text-honey-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="produk" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold text-honey-900">Produk Madu Multiflora</h2>
        <p className="mt-3 max-w-3xl text-honey-700">
          Madu multiflora adalah madu dari berbagai sumber nektar bunga dengan karakter rasa seimbang.
          Cocok untuk produk minuman, bakery, herbal, dan kebutuhan re-pack brand Anda.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <SectionCard title="Raw Honey" description="Minim proses, karakter rasa dan aroma lebih natural." />
          <SectionCard title="Filtered Honey" description="Filtrasi lebih halus untuk kebutuhan formulasi tertentu." />
          <SectionCard title="Kemasan Bulk" description="Jerigen 25kg, drum, dan opsi custom packaging." />
        </div>
      </section>

      <section id="keunggulan" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold text-honey-900">Target Market & Use Case</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {targetMarket.map((item) => (
            <SectionCard key={item} title={item} description={`Skema pasokan fleksibel untuk ${item.toLowerCase()}.`} />
          ))}
        </div>
      </section>

      <section id="trust" className="bg-white py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-honey-900">Bangun Trust dengan Data & Proses</h2>
            <ul className="mt-5 space-y-3 text-honey-700">
              <li>• Sertifikasi dapat ditampilkan: Halal / NIB / dokumen pendukung lainnya</li>
              <li>• Dokumentasi batch untuk transparansi pengiriman</li>
              <li>• Dukungan sampel sebelum kontrak supply berkala</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-honey-100 p-6">
            <h3 className="font-semibold text-honey-900">Alur Produksi</h3>
            <ol className="mt-4 space-y-3 text-sm text-honey-700">
              {proses.map((item, idx) => (
                <li key={item}>
                  <span className="mr-2 rounded bg-honey-100 px-2 py-1 text-xs font-semibold text-honey-900">
                    {idx + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="kontak" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-honey-900">Butuh Penawaran Harga B2B?</h2>
            <p className="mt-3 text-honey-700">
              Harga menyesuaikan volume, spesifikasi madu, dan jenis kemasan. Chat WhatsApp atau isi form
              agar tim kami kirim quotation lebih akurat.
            </p>
            <CTAButton href={whatsappLink} className="mt-6">
              Chat WhatsApp Tim Sales
            </CTAButton>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer className="border-t border-honey-100 bg-honey-900 py-10 text-honey-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">Alamat</h3>
            <p className="mt-2 text-sm text-honey-100">Jl. Contoh Industri No. 88, Jakarta, Indonesia</p>
          </div>
          <div>
            <h3 className="font-semibold">Kontak</h3>
            <p className="mt-2 text-sm text-honey-100">+62 812-3456-7890</p>
            <p className="text-sm text-honey-100">sales@madumultiflora.co.id</p>
          </div>
          <div>
            <h3 className="font-semibold">Social Media</h3>
            <p className="mt-2 text-sm text-honey-100">Instagram • TikTok • LinkedIn</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </main>
  );
}
