import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Pendaftaran mandiri dinonaktifkan. Hanya admin yang dapat membuat akun baru.",
    },
    { status: 403 }
  );
}
