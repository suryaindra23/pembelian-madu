import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const requiredFields = ["nama", "bisnis", "kebutuhanKg"];
  const missing = requiredFields.filter((field) => !body[field]);

  if (missing.length > 0) {
    return NextResponse.json({ message: "Data wajib belum lengkap", missing }, { status: 400 });
  }

  return NextResponse.json(
    {
      message: "Inquiry diterima",
      data: {
        ...body,
        receivedAt: new Date().toISOString(),
      },
    },
    { status: 200 },
  );
}
