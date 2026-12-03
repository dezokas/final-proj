import { NextRequest, NextResponse } from "next/server";
import {
  getAuthenticatedUser,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import { getRecordById, updateRecord } from "@/lib/sheets";
import { UserRecord } from "@/lib/types";

export async function GET() {
  const user = await getAuthenticatedUser();
  return NextResponse.json({ user });
}

export async function PATCH(request: NextRequest) {
  try {
    const currentUser = await getAuthenticatedUser();
    if (!currentUser) {
      return NextResponse.json(
        { error: "Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };

    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (!currentPassword || newPassword.length < 6) {
      return NextResponse.json(
        {
          error:
            "Password lama wajib diisi dan password baru minimal 6 karakter.",
        },
        { status: 400 }
      );
    }

    const fullUser = await getRecordById<UserRecord>("Users", currentUser.id);
    if (!fullUser) {
      return NextResponse.json(
        { error: "Akun tidak ditemukan." },
        { status: 404 }
      );
    }

    const valid = await verifyPassword(currentPassword, fullUser.password_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "Password lama tidak sesuai." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    await updateRecord<UserRecord>("Users", currentUser.id, {
      password_hash: newHash,
    });

    return NextResponse.json({ ok: true, message: "Password berhasil diubah." });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui password.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
