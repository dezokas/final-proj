import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { deleteRecord, listRecords, updateRecord } from "@/lib/sheets";
import { RoleRecord, UserRecord } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function isSystemRole(role: RoleRecord): boolean {
  return (
    role.is_system === true ||
    String(role.is_system).toLowerCase() === "true"
  );
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      name?: string;
      description?: string;
      permissions?: string[];
    };

    const roles = await listRecords<RoleRecord>("Roles");
    const target = roles.find((r) => r.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    const systemFlag = isSystemRole(target);
    const nextName =
      !systemFlag && body.name
        ? String(body.name)
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-_]+/g, "-")
        : target.name;

    if (
      !systemFlag &&
      nextName !== target.name &&
      roles.some((r) => r.id !== id && String(r.name).toLowerCase() === nextName)
    ) {
      return NextResponse.json(
        { error: `Nama role '${nextName}' sudah digunakan.` },
        { status: 409 }
      );
    }

    const nextDescription =
      body.description !== undefined
        ? String(body.description).trim()
        : target.description;

    const nextPermissions = Array.isArray(body.permissions)
      ? JSON.stringify(
          body.permissions.map((p) => String(p).trim()).filter(Boolean)
        )
      : target.permissions;

    const updated = await updateRecord<RoleRecord>("Roles", id, {
      name: nextName,
      description: nextDescription,
      permissions: nextPermissions,
    });

    return NextResponse.json({ role: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui role.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const [roles, users] = await Promise.all([
      listRecords<RoleRecord>("Roles"),
      listRecords<UserRecord>("Users"),
    ]);

    const target = roles.find((r) => r.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    if (isSystemRole(target)) {
      return NextResponse.json(
        { error: `Role bawaan sistem '${target.name}' tidak boleh dihapus.` },
        { status: 400 }
      );
    }

    if (users.some((u) => u.role_id === id)) {
      return NextResponse.json(
        {
          error:
            "Role ini masih dipakai oleh user. Pindahkan role user terkait terlebih dahulu.",
        },
        { status: 400 }
      );
    }

    await deleteRecord("Roles", id);
    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus role.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
