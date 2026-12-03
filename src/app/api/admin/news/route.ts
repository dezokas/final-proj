import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { normalizeNewsDateInput, sanitizeThumbnailUrl } from "@/lib/news";
import { createRecord, listRecords } from "@/lib/sheets";
import { saveFile } from "@/lib/storage";
import { NewsRecord } from "@/lib/types";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const news = await listRecords<NewsRecord>("News");
    const sorted = [...news].sort(
      (a, b) =>
        new Date(b.created_at || 0).getTime() -
        new Date(a.created_at || 0).getTime()
    );
    return NextResponse.json({ news: sorted });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat data berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let title = "";
    let excerpt = "";
    let content = "";
    let status: "draft" | "published" = "draft";
    let thumbnailPath = "/images/news-futsal.jpg";
    let createdAt: string | undefined;

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as {
        title?: string;
        excerpt?: string;
        content?: string;
        status?: string;
        thumbnail_path?: string;
        created_at?: string;
      };
      title = String(body.title || "").trim();
      excerpt = String(body.excerpt || "").trim();
      content = String(body.content || "").trim();
      status =
        String(body.status || "draft").toLowerCase() === "published"
          ? "published"
          : "draft";
      thumbnailPath = sanitizeThumbnailUrl(String(body.thumbnail_path || ""));
      createdAt = normalizeNewsDateInput(body.created_at);
    } else {
      const formData = await request.formData();
      title = String(formData.get("title") || "").trim();
      excerpt = String(formData.get("excerpt") || "").trim();
      content = String(formData.get("content") || "").trim();
      status =
        String(formData.get("status") || "draft").toLowerCase() === "published"
          ? "published"
          : "draft";
      const file = formData.get("thumbnail");
      const rawUrl = String(formData.get("thumbnail_path") || "").trim();
      createdAt = normalizeNewsDateInput(
        String(formData.get("created_at") || "")
      );
      if (file instanceof File && file.size > 0) {
        thumbnailPath = await saveFile(file);
      } else if (rawUrl) {
        thumbnailPath = sanitizeThumbnailUrl(rawUrl);
      }
    }

    if (title.length < 3) {
      return NextResponse.json(
        { error: "Judul berita minimal 3 karakter." },
        { status: 400 }
      );
    }
    if (!excerpt) {
      return NextResponse.json(
        { error: "Ringkasan (excerpt) berita wajib diisi." },
        { status: 400 }
      );
    }
    if (!content) {
      return NextResponse.json(
        { error: "Isi berita wajib diisi." },
        { status: 400 }
      );
    }

    const existing = await listRecords<NewsRecord>("News");
    const baseSlug = slugify(title) || `berita-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (existing.some((n) => n.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter++}`;
    }

    const payload: Record<string, unknown> = {
      title,
      slug: finalSlug,
      excerpt,
      content,
      thumbnail_path: thumbnailPath,
      status,
      author_id: auth.user.id,
    };
    if (createdAt) {
      payload.created_at = createdAt;
    }

    const created = await createRecord<NewsRecord>("News", payload);
    return NextResponse.json({ article: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan berita.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
