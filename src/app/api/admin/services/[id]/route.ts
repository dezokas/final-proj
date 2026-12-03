import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { deleteRecord, getRecordById, updateRecord } from "@/lib/sheets";
import { ServiceRecord } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const existing = await getRecordById<ServiceRecord>("Services", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 }
      );
    }

    const body = (await request.json()) as {
      title?: string;
      subtitle?: string;
      description?: string;
      icon?: string;
      icon_shape?: string;
      accent?: string;
      sort_order?: number | string;
    };

    const title =
      body.title !== undefined ? String(body.title).trim() : existing.title;
    const subtitle =
      body.subtitle !== undefined
        ? String(body.subtitle).trim()
        : existing.subtitle;
    const description =
      body.description !== undefined
        ? String(body.description).trim()
        : existing.description;
    const icon =
      body.icon !== undefined ? String(body.icon).trim() : existing.icon;
    const icon_shape =
      body.icon_shape !== undefined
        ? String(body.icon_shape).trim()
        : existing.icon_shape;
    const accent =
      body.accent !== undefined ? String(body.accent).trim() : existing.accent;
    const sort_order =
      body.sort_order !== undefined
        ? Number(body.sort_order) || 1
        : Number(existing.sort_order || 1);

    if (title.length < 2 || !subtitle || !description) {
      return NextResponse.json(
        { error: "Nama, subjudul, dan deskripsi layanan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const updated = await updateRecord<ServiceRecord>("Services", id, {
      title,
      subtitle,
      description,
      icon,
      icon_shape,
      accent,
      sort_order,
    });

    return NextResponse.json({ service: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui layanan.";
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
    const existing = await getRecordById<ServiceRecord>("Services", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 }
      );
    }

    await deleteRecord("Services", id);
    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus layanan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
