import { CTAButton } from "@/components/cta-button";
import { InquiryForm } from "@/components/inquiry-form";

export default function KontakPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">Kontak</h1>
      <p className="mt-3 text-honey-700">Hubungi tim sales kami untuk diskusi kebutuhan madu multiflora bulk.</p>
      <CTAButton href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20konsultasi%20madu%20multiflora">Konsultasi via WhatsApp</CTAButton>
      <div className="mt-8">
        <InquiryForm />
      </div>
    </main>
  );
}
