import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { createRecord, listRecords } from "@/lib/sheets";
import { ServiceRecord } from "@/lib/types";

export async function GET() {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const services = await listRecords<ServiceRecord>("Services");
    const sorted = [...services].sort(
      (a, b) => Number(a.sort_order || 999) - Number(b.sort_order || 999)
    );
    return NextResponse.json({ services: sorted });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat data layanan.";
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
      title?: string;
      subtitle?: string;
      description?: string;
      icon?: string;
      icon_shape?: string;
      accent?: string;
      sort_order?: number | string;
    };

    const title = String(body.title || "").trim();
    const subtitle = String(body.subtitle || "").trim();
    const description = String(body.description || "").trim();
    const icon = String(body.icon || "sports_soccer").trim();
    const icon_shape = String(body.icon_shape || "circle").trim();
    const accent = String(body.accent || "violet").trim();
    const sort_order = Number(body.sort_order || 1) || 1;

    if (title.length < 2) {
      return NextResponse.json(
        { error: "Nama layanan/fasilitas minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!subtitle || !description) {
      return NextResponse.json(
        { error: "Subjudul singkat dan deskripsi layanan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await createRecord<ServiceRecord>("Services", {
      title,
      subtitle,
      description,
      icon,
      icon_shape,
      accent,
      sort_order,
    });

    return NextResponse.json({ service: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menambah layanan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
