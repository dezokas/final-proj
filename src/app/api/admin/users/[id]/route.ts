import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { deleteRecord, listRecords, updateRecord } from "@/lib/sheets";
import { RoleRecord, UserRecord } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function countActiveAdmins(users: UserRecord[], adminRoleId?: string): number {
  if (!adminRoleId) return 0;
  return users.filter(
    (u) =>
      u.role_id === adminRoleId &&
      String(u.status).toLowerCase() === "active"
  ).length;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      role_id?: string;
      status?: string;
      name?: string;
    };

    const [users, roles] = await Promise.all([
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    const target = users.find((u) => u.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "User tidak ditemukan." },
        { status: 404 }
      );
    }

    const adminRole = roles.find(
      (r) => String(r.name).toLowerCase() === "admin"
    );

    const nextStatus =
      body.status !== undefined ? String(body.status).toLowerCase() : target.status;
    const nextRoleId =
      body.role_id !== undefined ? String(body.role_id) : target.role_id;

    if (nextStatus !== "active" && nextStatus !== "inactive") {
      return NextResponse.json(
        { error: "Status user hanya boleh 'active' atau 'inactive'." },
        { status: 400 }
      );
    }

    if (!roles.some((r) => r.id === nextRoleId)) {
      return NextResponse.json(
        { error: "Role yang dipilih tidak valid." },
        { status: 400 }
      );
    }

    if (target.id === auth.user.id && nextStatus === "inactive") {
      return NextResponse.json(
        { error: "Anda tidak dapat menonaktifkan akun Anda sendiri." },
        { status: 400 }
      );
    }

    const isTargetCurrentlyActiveAdmin =
      adminRole &&
      target.role_id === adminRole.id &&
      String(target.status).toLowerCase() === "active";
    const willStillBeActiveAdmin =
      adminRole && nextRoleId === adminRole.id && nextStatus === "active";

    if (
      isTargetCurrentlyActiveAdmin &&
      !willStillBeActiveAdmin &&
      countActiveAdmins(users, adminRole?.id) <= 1
    ) {
      return NextResponse.json(
        {
          error:
            "Tidak dapat mengubah role atau menonaktifkan admin aktif terakhir.",
        },
        { status: 400 }
      );
    }

    const updated = await updateRecord<UserRecord>("Users", id, {
      role_id: nextRoleId,
      status: nextStatus,
      name: body.name !== undefined ? String(body.name).trim() : target.name,
    });

    const updatedRole = roles.find((r) => r.id === updated.role_id);

    return NextResponse.json({
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        role_id: updated.role_id,
        role_name: updatedRole ? String(updatedRole.name).toLowerCase() : "user",
        status: updated.status,
        created_at: updated.created_at,
        updated_at: updated.updated_at,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui user.";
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

    if (id === auth.user.id) {
      return NextResponse.json(
        { error: "Anda tidak dapat menghapus akun Anda sendiri." },
        { status: 400 }
      );
    }

    const [users, roles] = await Promise.all([
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    const target = users.find((u) => u.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "User tidak ditemukan." },
        { status: 404 }
      );
    }

    const adminRole = roles.find(
      (r) => String(r.name).toLowerCase() === "admin"
    );

    if (
      adminRole &&
      target.role_id === adminRole.id &&
      String(target.status).toLowerCase() === "active" &&
      countActiveAdmins(users, adminRole.id) <= 1
    ) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus admin aktif terakhir." },
        { status: 400 }
      );
    }

    await deleteRecord("Users", id);
    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus user.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
