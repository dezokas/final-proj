import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { createRecord, getRecordById, updateRecord } from "@/lib/sheets";
import { FullSiteContent, getSiteContent } from "@/lib/site-content";
import { SiteContentRecord } from "@/lib/types";

const ALLOWED_SECTIONS = new Set<keyof FullSiteContent>([
  "brand",
  "hero",
  "about",
  "section_headers",
]);

export async function GET() {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const content = await getSiteContent();
    return NextResponse.json({ content });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat konten website.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      section?: string;
      data?: Record<string, unknown>;
    };

    const section = String(body.section || "") as keyof FullSiteContent;
    if (!ALLOWED_SECTIONS.has(section)) {
      return NextResponse.json(
        { error: "Section konten tidak valid." },
        { status: 400 }
      );
    }

    if (!body.data || typeof body.data !== "object") {
      return NextResponse.json(
        { error: "Data konten section tidak valid." },
        { status: 400 }
      );
    }

    const serialized = JSON.stringify(body.data);
    const existing = await getRecordById<SiteContentRecord>(
      "SiteContent",
      section
    );

    if (existing) {
      await updateRecord<SiteContentRecord>("SiteContent", section, {
        section,
        data: serialized,
      });
    } else {
      await createRecord<SiteContentRecord>("SiteContent", {
        id: section,
        section,
        data: serialized,
      });
    }

    const updated = await getSiteContent();
    return NextResponse.json({ content: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan konten website.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
