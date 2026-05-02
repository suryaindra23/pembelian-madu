import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { nama, bisnis, kebutuhanKg, catatan } = body;

  if (!nama || !bisnis || !kebutuhanKg) {
    return NextResponse.json(
      { message: "Nama, nama bisnis, dan kebutuhan (kg) wajib diisi." },
      { status: 400 },
    );
  }

  const kebutuhan = Number(kebutuhanKg);
  if (Number.isNaN(kebutuhan) || kebutuhan < 25) {
    return NextResponse.json(
      { message: "Minimal kebutuhan pembelian adalah 25kg." },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      message: "Inquiry diterima. Tim sales akan menghubungi Anda.",
      data: {
        nama,
        bisnis,
        kebutuhanKg: kebutuhan,
        catatan: catatan || "-",
        receivedAt: new Date().toISOString(),
      },
    },
    { status: 200 },
  );
}
