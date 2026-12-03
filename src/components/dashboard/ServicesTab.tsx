"use client";

import React, { useState } from "react";
import { ServiceRecord } from "@/lib/types";
import { Icon, IconName } from "@/components/Icon";

const ICON_OPTIONS: { value: IconName; label: string }[] = [
  { value: "sports_soccer", label: "Futsal / Sepak Bola" },
  { value: "sports_basketball", label: "Basket" },
  { value: "pool", label: "Kolam Renang" },
  { value: "sports_tennis", label: "Bulu Tangkis / Tenis" },
  { value: "school", label: "Akademi / Pelatihan" },
  { value: "emoji_events", label: "Turnamen / Piala" },
  { value: "verified", label: "Fasilitas Unggulan" },
  { value: "groups", label: "Komunitas / Pelatih" },
  { value: "schedule", label: "Jadwal / Reservasi" },
];

const ACCENT_OPTIONS = [
  { value: "violet", label: "Court Violet (Ungu)" },
  { value: "lime", label: "Electric Lime (Hijau)" },
  { value: "magenta", label: "Pop Magenta (Pink)" },
];

const SHAPE_OPTIONS = [
  { value: "circle", label: "Lingkaran" },
  { value: "tilt-right", label: "Kotak Miring Kanan" },
  { value: "tilt-left", label: "Kotak Miring Kiri" },
];

const accentBgMap: Record<string, string> = {
  violet: "bg-light-primary text-light-on-primary",
  lime: "bg-light-secondary-container text-light-on-secondary-container",
  magenta: "bg-light-tertiary text-light-on-tertiary",
};

const shapeMap: Record<string, string> = {
  circle: "rounded-full",
  "tilt-right": "rounded-xl rotate-6",
  "tilt-left": "rounded-xl -rotate-6",
};

interface ServicesTabProps {
  services: ServiceRecord[];
  setupError: string | null;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

export function ServicesTab({
  services,
  setupError,
  onRefresh,
  onNotify,
}: ServicesTabProps) {
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ServiceRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<ServiceRecord | null>(null);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState<string>("sports_soccer");
  const [iconShape, setIconShape] = useState<string>("circle");
  const [accent, setAccent] = useState<string>("lime");
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setTitle("");
    setSubtitle("");
    setDescription("");
    setIcon("sports_soccer");
    setIconShape("circle");
    setAccent("lime");
    setSortOrder(services.length + 1);
  };

  const openEdit = (item: ServiceRecord) => {
    setCreating(false);
    setEditing(item);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setDescription(item.description);
    setIcon(item.icon || "sports_soccer");
    setIconShape(item.icon_shape || "circle");
    setAccent(item.accent || "violet");
    setSortOrder(Number(item.sort_order || 1));
  };

  const closeForm = () => {
    setCreating(false);
    setEditing(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editing
        ? `/api/admin/services/${editing.id}`
        : "/api/admin/services";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          subtitle: subtitle.trim(),
          description: description.trim(),
          icon,
          icon_shape: iconShape,
          accent,
          sort_order: sortOrder,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menyimpan layanan.", true);
        return;
      }

      onNotify(
        editing
          ? "Layanan & fasilitas berhasil diperbarui."
          : "Layanan & fasilitas baru berhasil ditambahkan."
      );
      closeForm();
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server saat menyimpan layanan.", true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/services/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menghapus layanan.", true);
        return;
      }
      onNotify(`Layanan '${confirmDelete.title}' berhasil dihapus.`);
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server saat menghapus layanan.", true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface">
            Layanan &amp; Fasilitas
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Tambah, ubah, atau hapus kartu layanan &amp; fasilitas yang tampil di Landing Page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
        >
          + Tambah Layanan
        </button>
      </div>

      {setupError && (
        <div className="p-4 rounded-xl bg-light-error-container text-light-on-error-container font-body text-body-sm">
          <strong>Perlu Update Apps Script:</strong> {setupError}. Salin ulang{" "}
          <code>code.gs</code> &amp; <code>setup.gs</code> terbaru ke editor Apps Script, jalankan{" "}
          <code>initTables()</code> sekali, lalu lakukan{" "}
          <em>Deploy → Manage deployments → Edit → New version → Deploy</em>.
        </div>
      )}

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-title text-title-md text-light-on-surface">
              {editing ? "Edit Layanan & Fasilitas" : "Tambah Layanan Baru"}
            </h3>
            <button
              type="button"
              onClick={closeForm}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-title"
                className="font-label text-label-md text-light-on-surface"
              >
                Nama Layanan / Fasilitas
              </label>
              <input
                id="service-title"
                type="text"
                required
                minLength={2}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Lapangan Futsal Sintetis"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-subtitle"
                className="font-label text-label-md text-light-on-surface"
              >
                Subjudul / Label Singkat
              </label>
              <input
                id="service-subtitle"
                type="text"
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Contoh: FIFA Quality Turf"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="service-description"
              className="font-label text-label-md text-light-on-surface"
            >
              Deskripsi
            </label>
            <textarea
              id="service-description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan fasilitas atau keunggulan layanan ini..."
              className="rounded-md border border-light-outline-variant px-3.5 py-2 font-body text-body-md"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-icon"
                className="font-label text-label-md text-light-on-surface"
              >
                Ikon
              </label>
              <select
                id="service-icon"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-accent"
                className="font-label text-label-md text-light-on-surface"
              >
                Warna Aksen
              </label>
              <select
                id="service-accent"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm"
              >
                {ACCENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-shape"
                className="font-label text-label-md text-light-on-surface"
              >
                Bentuk Ikon
              </label>
              <select
                id="service-shape"
                value={iconShape}
                onChange={(e) => setIconShape(e.target.value)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm"
              >
                {SHAPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="service-order"
                className="font-label text-label-md text-light-on-surface"
              >
                Urutan Tampil
              </label>
              <input
                id="service-order"
                type="number"
                min={1}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value) || 1)}
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {submitting ? "Menyimpan..." : "Simpan Layanan"}
          </button>
        </form>
      )}

      {services.length === 0 && !setupError ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Belum ada data layanan di spreadsheet. Klik <strong>+ Tambah Layanan</strong> untuk menambahkan.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-11 h-11 flex items-center justify-center shrink-0 ${
                    shapeMap[service.icon_shape] || "rounded-full"
                  } ${accentBgMap[service.accent] || accentBgMap.violet}`}
                >
                  <Icon
                    name={(service.icon as IconName) || "sports_soccer"}
                    className="w-5 h-5"
                  />
                </div>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Urutan #{service.sort_order || 1}
                </span>
              </div>

              <div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {service.title}
                </h3>
                <p className="font-body text-body-sm text-light-primary">
                  {service.subtitle}
                </p>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                {service.description}
              </p>

              <div className="flex items-center gap-2 pt-3 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => openEdit(service)}
                  className="px-3.5 py-1.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm"
                >
                  Ubah
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(service)}
                  className="px-3.5 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm ml-auto"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Layanan"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest rounded-xl max-w-md w-full p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Hapus Layanan?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Anda yakin ingin menghapus <strong>{confirmDelete.title}</strong>?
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
