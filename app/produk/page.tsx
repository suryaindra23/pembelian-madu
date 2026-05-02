import { SectionCard } from "@/components/section-card";

export default function ProdukPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">Produk Madu Multiflora</h1>
      <p className="mt-3 text-honey-700">Madu multiflora adalah madu dari berbagai nektar bunga, dengan karakter rasa seimbang dan cocok untuk kebutuhan komersial.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <SectionCard title="Karakteristik" description="Warna amber keemasan, aroma floral natural, rasa manis lembut." />
        <SectionCard title="Manfaat" description="Sumber energi alami, bahan baku minuman, bakery, dan produk herbal." />
        <SectionCard title="Varian" description="Raw honey dan filtered honey sesuai kebutuhan formulasi produk." />
      </div>
      <h2 className="mt-10 text-2xl font-bold">Opsi Kemasan</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-honey-700">
        <li>Jerigen 25kg</li>
        <li>Drum</li>
        <li>Custom packaging</li>
      </ul>
    </main>
  );
}
