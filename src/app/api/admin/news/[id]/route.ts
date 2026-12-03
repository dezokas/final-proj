import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { normalizeNewsDateInput, sanitizeThumbnailUrl } from "@/lib/news";
import { deleteRecord, getRecordById, updateRecord } from "@/lib/sheets";
import { deleteFile, saveFile } from "@/lib/storage";
import { NewsRecord } from "@/lib/types";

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
    const existing = await getRecordById<NewsRecord>("News", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let title = existing.title;
    let excerpt = existing.excerpt;
    let content = existing.content;
    let status: "draft" | "published" =
      existing.status === "published" ? "published" : "draft";
    let thumbnailPath = existing.thumbnail_path;
    let createdAt = existing.created_at;

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as {
        title?: string;
        excerpt?: string;
        content?: string;
        status?: string;
        thumbnail_path?: string;
        created_at?: string;
      };
      if (body.title !== undefined) title = String(body.title).trim();
      if (body.excerpt !== undefined) excerpt = String(body.excerpt).trim();
      if (body.content !== undefined) content = String(body.content).trim();
      if (body.status !== undefined) {
        status =
          String(body.status).toLowerCase() === "published"
            ? "published"
            : "draft";
      }
      if (body.thumbnail_path !== undefined) {
        thumbnailPath = sanitizeThumbnailUrl(
          String(body.thumbnail_path),
          existing.thumbnail_path || "/images/news-futsal.jpg"
        );
      }
      if (body.created_at !== undefined) {
        const parsedDate = normalizeNewsDateInput(body.created_at);
        if (parsedDate) createdAt = parsedDate;
      }
    } else {
      const formData = await request.formData();
      title = String(formData.get("title") || existing.title).trim();
      excerpt = String(formData.get("excerpt") || existing.excerpt).trim();
      content = String(formData.get("content") || existing.content).trim();
      status =
        String(formData.get("status") || existing.status).toLowerCase() ===
        "published"
          ? "published"
          : "draft";
      const file = formData.get("thumbnail");
      const rawUrl = formData.get("thumbnail_path");
      const rawDate = formData.get("created_at");
      if (typeof rawDate === "string" && rawDate.trim()) {
        const parsedDate = normalizeNewsDateInput(rawDate);
        if (parsedDate) createdAt = parsedDate;
      }
      if (file instanceof File && file.size > 0) {
        const savedPath = await saveFile(file);
        if (existing.thumbnail_path) {
          await deleteFile(existing.thumbnail_path);
        }
        thumbnailPath = savedPath;
      } else if (typeof rawUrl === "string") {
        thumbnailPath = sanitizeThumbnailUrl(
          rawUrl,
          existing.thumbnail_path || "/images/news-futsal.jpg"
        );
      }
    }

    if (title.length < 3 || !excerpt || !content) {
      return NextResponse.json(
        { error: "Judul, ringkasan, dan isi berita tidak boleh kosong." },
        { status: 400 }
      );
    }

    const updated = await updateRecord<NewsRecord>("News", id, {
      title,
      excerpt,
      content,
      thumbnail_path: thumbnailPath,
      status,
      created_at: createdAt,
    });

    return NextResponse.json({ article: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui berita.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const auth = await requireAdminUser();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const existing = await getRecordById<NewsRecord>("News", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    await deleteRecord("News", id);
    if (existing.thumbnail_path) {
      await deleteFile(existing.thumbnail_path);
    }

    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
