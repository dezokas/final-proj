"use client";

import React, { useState } from "react";
import { RoleRecord } from "@/lib/types";

const AVAILABLE_PERMISSIONS = [
  { key: "dashboard:access", label: "Akses Dashboard" },
  { key: "news:manage", label: "Kelola Berita" },
  { key: "users:manage", label: "Kelola User" },
  { key: "roles:manage", label: "Kelola Role" },
  { key: "profile:read", label: "Lihat Profil Sendiri" },
];

function parsePermissions(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

interface RolesTabProps {
  roles: RoleRecord[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

export function RolesTab({ roles, onRefresh, onNotify }: RolesTabProps) {
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<RoleRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<RoleRecord | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<string[]>(["profile:read"]);
  const [submitting, setSubmitting] = useState(false);

  const isSystem = (role: RoleRecord) =>
    role.is_system === true || String(role.is_system).toLowerCase() === "true";

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setName("");
    setDescription("");
    setPermissions(["profile:read"]);
  };

  const openEdit = (role: RoleRecord) => {
    setCreating(false);
    setEditing(role);
    setName(role.name);
    setDescription(role.description);
    setPermissions(parsePermissions(role.permissions));
  };

  const togglePerm = (perm: string) => {
    setPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editing
        ? `/api/admin/roles/${editing.id}`
        : "/api/admin/roles";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          permissions,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menyimpan role.", true);
        return;
      }

      onNotify(
        editing ? "Role berhasil diperbarui." : "Role baru berhasil dibuat."
      );
      setCreating(false);
      setEditing(null);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server.", true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/roles/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menghapus role.", true);
        return;
      }
      onNotify(`Role '${confirmDelete.name}' berhasil dihapus.`);
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server.", true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface">
            Manajemen Role
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Role bawaan sistem (<code>admin</code> &amp; <code>user</code>) tidak dapat dihapus.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
        >
          + Tambah Role
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-md text-light-on-surface">
              {editing ? `Ubah Role: ${editing.name}` : "Buat Role Baru"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="font-label text-label-md text-light-on-surface-variant"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="role-name"
                className="font-label text-label-md text-light-on-surface"
              >
                Nama Role
              </label>
              <input
                id="role-name"
                type="text"
                required
                disabled={Boolean(editing && isSystem(editing))}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: editor"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md disabled:bg-light-surface-container"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="role-desc"
                className="font-label text-label-md text-light-on-surface"
              >
                Deskripsi
              </label>
              <input
                id="role-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi singkat hak akses role"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Permission
            </span>
            <div className="flex flex-wrap gap-3">
              {AVAILABLE_PERMISSIONS.map((perm) => (
                <label
                  key={perm.key}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={permissions.includes(perm.key)}
                    onChange={() => togglePerm(perm.key)}
                  />
                  <span className="font-body text-body-sm text-light-on-surface">
                    {perm.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md disabled:opacity-60"
          >
            {submitting ? "Menyimpan..." : "Simpan Role"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map((role) => {
          const sys = isSystem(role);
          const perms = parsePermissions(role.permissions);

          return (
            <div
              key={role.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-md text-light-on-surface uppercase">
                  {role.name}
                </h3>
                {sys && (
                  <span className="px-3 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    Role Sistem
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {role.description || "Tanpa deskripsi."}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {perms.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-0.5 rounded-md bg-light-surface-container font-mono text-label-sm text-light-primary"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-2 mt-auto border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => openEdit(role)}
                  className="px-3.5 py-1.5 rounded-full bg-light-surface-container font-label text-label-sm text-light-on-surface"
                >
                  Ubah
                </button>
                {!sys && (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(role)}
                    className="px-3.5 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm ml-auto"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Role"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest rounded-xl max-w-md w-full p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Hapus Role?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Anda yakin ingin menghapus role <strong>{confirmDelete.name}</strong>?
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
                className="px-5 py-2 rounded-full bg-light-error text-light-on-error font-label text-label-md"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
