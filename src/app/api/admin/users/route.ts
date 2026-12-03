import { NextRequest, NextResponse } from "next/server";
import { hashPassword, requireAdminUser } from "@/lib/auth";
import { createRecord, findOneRecord, listRecords } from "@/lib/sheets";
import { RoleRecord, SafeUser, UserRecord } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const [users, roles] = await Promise.all([
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    const roleMap = new Map(
      roles.map((r) => [r.id, String(r.name).toLowerCase()])
    );

    const safeUsers: SafeUser[] = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role_id: u.role_id,
      role_name: roleMap.get(u.role_id) || "user",
      status: u.status || "active",
      created_at: u.created_at,
      updated_at: u.updated_at,
    }));

    return NextResponse.json({ users: safeUsers });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat data user.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      password?: string;
      role_id?: string;
      status?: string;
    };

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const status =
      String(body.status || "active").toLowerCase() === "inactive"
        ? "inactive"
        : "active";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const [existing, roles] = await Promise.all([
      findOneRecord<UserRecord>("Users", { email }),
      listRecords<RoleRecord>("Roles"),
    ]);

    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Gunakan email lain." },
        { status: 409 }
      );
    }

    const defaultRole =
      roles.find((r) => r.id === body.role_id) ||
      roles.find((r) => String(r.name).toLowerCase() === "user");

    if (!defaultRole) {
      return NextResponse.json(
        { error: "Role yang dipilih tidak ditemukan." },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(password);
    const created = await createRecord<UserRecord>("Users", {
      name,
      email,
      password_hash: passwordHash,
      role_id: defaultRole.id,
      status,
    });

    const safeUser: SafeUser = {
      id: created.id,
      name: created.name,
      email: created.email,
      role_id: created.role_id,
      role_name: String(defaultRole.name).toLowerCase(),
      status: created.status,
      created_at: created.created_at,
      updated_at: created.updated_at,
    };

    return NextResponse.json({ user: safeUser }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal membuat akun baru.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
