import { NextRequest, NextResponse } from "next/server";
import {
  buildSessionCookieOptions,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { findOneRecord, isSheetsConfigured, listRecords } from "@/lib/sheets";
import { RoleRecord, UserRecord } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    if (!isSheetsConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database Google Spreadsheet belum terhubung. Atur APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET terlebih dahulu.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const user = await findOneRecord<UserRecord>("Users", { email });
    if (!user) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    if (String(user.status).toLowerCase() !== "active") {
      return NextResponse.json(
        { error: "Akun Anda sedang dinonaktifkan. Hubungi admin." },
        { status: 403 }
      );
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const roles = await listRecords<RoleRecord>("Roles");
    const role = roles.find((r) => r.id === user.role_id);
    const roleName = role ? String(role.name).toLowerCase() : "user";

    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      roleId: user.role_id,
      roleName,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role_id: user.role_id,
        role_name: roleName,
        status: user.status,
      },
    });

    response.cookies.set(token ? { ...buildSessionCookieOptions(), value: token } : { ...buildSessionCookieOptions(), value: "" });
    return response;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memproses login.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
