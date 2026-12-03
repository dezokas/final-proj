import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { createRecord, listRecords } from "@/lib/sheets";
import { RoleRecord } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const roles = await listRecords<RoleRecord>("Roles");
    return NextResponse.json({ roles });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat data role.";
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
      description?: string;
      permissions?: string[];
    };

    const name = String(body.name || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-");
    const description = String(body.description || "").trim();
    const permissions = Array.isArray(body.permissions)
      ? body.permissions.map((p) => String(p).trim()).filter(Boolean)
      : [];

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama role minimal 2 karakter (huruf/angka)." },
        { status: 400 }
      );
    }

    const existingRoles = await listRecords<RoleRecord>("Roles");
    if (
      existingRoles.some((r) => String(r.name).toLowerCase() === name)
    ) {
      return NextResponse.json(
        { error: `Role '${name}' sudah ada.` },
        { status: 409 }
      );
    }

    const created = await createRecord<RoleRecord>("Roles", {
      name,
      description,
      permissions: JSON.stringify(permissions),
      is_system: false,
    });

    return NextResponse.json({ role: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal membuat role baru.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
