"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setStatus("success");
      event.currentTarget.reset();
      return;
    }

    const data = await response.json();
    setErrorMessage(data?.message || "Terjadi kendala. Silakan coba lagi.");
    setStatus("error");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-honey-100 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold">Form Inquiry B2B</h3>
      <input name="nama" required placeholder="Nama" className="w-full rounded-lg border p-3" />
      <input name="bisnis" required placeholder="Nama Bisnis" className="w-full rounded-lg border p-3" />
      <input
        name="kebutuhanKg"
        required
        type="number"
        min={25}
        placeholder="Kebutuhan (minimal 25kg)"
        className="w-full rounded-lg border p-3"
      />
      <textarea name="catatan" rows={4} placeholder="Catatan kebutuhan" className="w-full rounded-lg border p-3" />
      <button className="w-full rounded-xl bg-honey-500 p-3 font-semibold text-white hover:bg-honey-700" disabled={status === "loading"}>
        {status === "loading" ? "Mengirim..." : "Kirim Inquiry"}
      </button>
      {status === "success" && <p className="text-sm text-green-700">Inquiry terkirim. Tim kami akan segera menghubungi Anda.</p>}
      {status === "error" && <p className="text-sm text-red-700">{errorMessage}</p>}
    </form>
  );
}
