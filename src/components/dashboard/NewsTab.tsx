"use client";

import React, { useState } from "react";
import Image from "next/image";
import { NewsRecord } from "@/lib/types";

interface NewsTabProps {
  news: NewsRecord[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

function toDateInputValue(isoDate?: string): string {
  if (!isoDate) {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(isoDate)) {
    return isoDate.slice(0, 10);
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}

function formatReadableDate(isoDate?: string): string {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MEI",
    "JUN",
    "JUL",
    "AGU",
    "SEP",
    "OKT",
    "NOV",
    "DES",
  ];
  const day = String(parsed.getDate()).padStart(2, "0");
  const month = months[parsed.getMonth()];
  const year = parsed.getFullYear();
  return `${day} ${month} ${year}`;
}

export function NewsTab({ news, onRefresh, onNotify }: NewsTabProps) {
  const [editing, setEditing] = useState<NewsRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [previewing, setPreviewing] = useState<NewsRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<NewsRecord | null>(null);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [createdDate, setCreatedDate] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setTitle("");
    setExcerpt("");
    setContent("");
    setStatus("published");
    setCreatedDate(toDateInputValue());
    setThumbnailUrl("");
  };

  const openEdit = (item: NewsRecord) => {
    setCreating(false);
    setEditing(item);
    setTitle(item.title);
    setExcerpt(item.excerpt);
    setContent(item.content);
    setStatus(item.status === "published" ? "published" : "draft");
    setCreatedDate(toDateInputValue(item.created_at));
    setThumbnailUrl(item.thumbnail_path || "");
  };

  const closeForm = () => {
    setCreating(false);
    setEditing(null);
    setCreatedDate("");
    setThumbnailUrl("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editing
        ? `/api/admin/news/${editing.id}`
        : "/api/admin/news";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          excerpt: excerpt.trim(),
          content: content.trim(),
          status,
          created_at: createdDate.trim(),
          thumbnail_path: thumbnailUrl.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menyimpan berita.", true);
        return;
      }

      onNotify(
        editing ? "Berita berhasil diperbarui." : "Berita baru berhasil ditambahkan."
      );
      closeForm();
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server saat menyimpan berita.", true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/news/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menghapus berita.", true);
        return;
      }
      onNotify("Berita berhasil dihapus.");
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server saat menghapus berita.", true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface">
            Daftar Berita &amp; Agenda
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Berita berstatus <strong>published</strong> otomatis tampil di landing page dan halaman berita.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
        >
          + Tambah Berita
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-title text-title-md text-light-on-surface">
              {editing ? "Edit Berita" : "Tambah Berita Baru"}
            </h3>
            <button
              type="button"
              onClick={closeForm}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1 md:col-span-1">
              <label
                htmlFor="news-title"
                className="font-label text-label-md text-light-on-surface"
              >
                Judul Berita
              </label>
              <input
                id="news-title"
                type="text"
                required
                minLength={3}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="news-date"
                className="font-label text-label-md text-light-on-surface"
              >
                Tanggal Berita
              </label>
              <input
                id="news-date"
                type="date"
                required
                value={createdDate}
                onChange={(e) => setCreatedDate(e.target.value)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="news-status"
                className="font-label text-label-md text-light-on-surface"
              >
                Status Publikasi
              </label>
              <select
                id="news-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value === "published" ? "published" : "draft")
                }
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              >
                <option value="published">Published (Tampil di Website)</option>
                <option value="draft">Draft (Disimpan Saja)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="news-excerpt"
              className="font-label text-label-md text-light-on-surface"
            >
              Ringkasan Singkat (Excerpt)
            </label>
            <textarea
              id="news-excerpt"
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="rounded-md border border-light-outline-variant px-3.5 py-2 font-body text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="news-content"
              className="font-label text-label-md text-light-on-surface"
            >
              Isi Berita Lengkap
            </label>
            <textarea
              id="news-content"
              rows={5}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="rounded-md border border-light-outline-variant px-3.5 py-2 font-body text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-thumbnail-url"
              className="font-label text-label-md text-light-on-surface"
            >
              Link Gambar Thumbnail
            </label>
            <input
              id="news-thumbnail-url"
              type="text"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://contoh.com/foto-berita.jpg atau /images/news-futsal.jpg"
              className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
            />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Tempel link URL gambar (<code>https://...</code>). Jika dikosongkan, memakai gambar default.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
            >
              {submitting ? "Menyimpan..." : "Simpan Berita"}
            </button>
            <button
              type="button"
              onClick={() =>
                setPreviewing({
                  id: editing?.id || "preview",
                  title: title || "Pratinjau Judul Berita",
                  slug: "preview",
                  excerpt: excerpt || "Ringkasan berita...",
                  content: content || "Isi berita...",
                  thumbnail_path:
                    thumbnailUrl.trim() ||
                    editing?.thumbnail_path ||
                    "/images/news-futsal.jpg",
                  status,
                  author_id: "",
                  created_at: createdDate
                    ? `${createdDate}T08:00:00.000Z`
                    : new Date().toISOString(),
                  updated_at: new Date().toISOString(),
                })
              }
              className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-on-surface"
            >
              Pratinjau
            </button>
          </div>
        </form>
      )}

      {news.length === 0 ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Belum ada berita di database. Klik <strong>+ Tambah Berita</strong> untuk membuat artikel pertama.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {news.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col"
            >
              <div className="h-40 bg-light-surface-container-high relative">
                <Image
                  src={item.thumbnail_path || "/images/news-futsal.jpg"}
                  alt={item.title}
                  width={600}
                  height={320}
                  unoptimized
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full font-label text-label-sm ${
                    item.status === "published"
                      ? "bg-light-secondary-container text-light-on-secondary-container"
                      : "bg-light-surface-container-highest text-light-on-surface"
                  }`}
                >
                  {item.status === "published" ? "Published" : "Draft"}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1 gap-2">
                <span className="font-mono text-label-sm text-light-primary">
                  {formatReadableDate(item.created_at)}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                  {item.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="px-3.5 py-1.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewing(item)}
                    className="px-3.5 py-1.5 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm hover:bg-light-surface-container-high"
                  >
                    Pratinjau
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(item)}
                    className="px-3.5 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm hover:opacity-90 ml-auto"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal Pratinjau */}
      {previewing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Berita"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
              <span className="font-label text-label-md text-light-primary">
                Pratinjau Berita
              </span>
              <button
                type="button"
                onClick={() => setPreviewing(null)}
                className="px-3 py-1 rounded-full bg-light-surface-container font-label text-label-sm"
              >
                Tutup
              </button>
            </div>
            <img
              src={previewing.thumbnail_path || "/images/news-futsal.jpg"}
              alt={previewing.title}
              className="w-full h-56 object-cover rounded-lg"
            />
            <span className="font-mono text-label-sm text-light-primary">
              {formatReadableDate(previewing.created_at)}
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              {previewing.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant font-medium">
              {previewing.excerpt}
            </p>
            <div className="flex flex-col gap-3">
              {previewing.content.split(/\n\n+/).map((p, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-md text-light-on-surface"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Berita"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest rounded-xl max-w-md w-full p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Hapus Berita?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Anda yakin ingin menghapus <strong>{confirmDelete.title}</strong>? Tindakan ini tidak bisa dibatalkan.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleDelete}
                className="px-5 py-2 rounded-full bg-light-error text-light-on-error font-label text-label-md disabled:opacity-60"
              >
                {submitting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
