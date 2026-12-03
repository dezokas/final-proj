"use client";

import React, { useMemo, useState } from "react";
import { RoleRecord, SafeUser } from "@/lib/types";

interface UsersTabProps {
  users: SafeUser[];
  roles: RoleRecord[];
  currentUserId: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

export function UsersTab({
  users,
  roles,
  currentUserId,
  onRefresh,
  onNotify,
}: UsersTabProps) {
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<SafeUser | null>(null);

  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRoleId, setNewRoleId] = useState("");
  const [newStatus, setNewStatus] = useState<"active" | "inactive">("active");
  const [submittingCreate, setSubmittingCreate] = useState(false);

  const defaultUserRoleId = useMemo(() => {
    const found = roles.find((r) => r.name.toLowerCase() === "user");
    return found?.id || roles[0]?.id || "";
  }, [roles]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role_name.toLowerCase().includes(q)
    );
  }, [users, search]);

  const openCreate = () => {
    setCreating(true);
    setNewName("");
    setNewEmail("");
    setNewPassword("");
    setNewRoleId(defaultUserRoleId);
    setNewStatus("active");
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingCreate(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName.trim(),
          email: newEmail.trim(),
          password: newPassword,
          role_id: newRoleId || defaultUserRoleId,
          status: newStatus,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal membuat akun baru.", true);
        return;
      }
      onNotify(`Akun ${newEmail.trim()} berhasil dibuat.`);
      setCreating(false);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server saat membuat akun.", true);
    } finally {
      setSubmittingCreate(false);
    }
  };

  const handleUpdateUser = async (
    id: string,
    payload: { role_id?: string; status?: string }
  ) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal memperbarui user.", true);
        return;
      }
      onNotify("Data user berhasil diperbarui.");
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server.", true);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setBusyId(confirmDelete.id);
    try {
      const res = await fetch(`/api/admin/users/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(data.error || "Gagal menghapus user.", true);
        return;
      }
      onNotify(`User ${confirmDelete.email} berhasil dihapus.`);
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      onNotify("Gagal menghubungi server.", true);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface">
            Manajemen User
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Buat akun baru, atur role, dan kelola status aktif akun. Hanya admin yang dapat membuat akun baru.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="w-full sm:w-64">
            <label htmlFor="user-search" className="sr-only">
              Cari user
            </label>
            <input
              id="user-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, email, atau role..."
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-body text-body-sm focus:border-light-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container shrink-0"
          >
            + Buat Akun
          </button>
        </div>
      </div>

      {creating && (
        <form
          onSubmit={handleCreateUser}
          className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-title text-title-md text-light-on-surface">
              Buat Akun Baru
            </h3>
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="new-user-name"
                className="font-label text-label-md text-light-on-surface"
              >
                Nama Lengkap
              </label>
              <input
                id="new-user-name"
                type="text"
                required
                minLength={2}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Ahmad Fauzi"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="new-user-email"
                className="font-label text-label-md text-light-on-surface"
              >
                Email
              </label>
              <input
                id="new-user-email"
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="new-user-password"
                className="font-label text-label-md text-light-on-surface"
              >
                Password (minimal 6 karakter)
              </label>
              <input
                id="new-user-password"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Buat password akun"
                className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-user-role"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Role
                </label>
                <select
                  id="new-user-role"
                  value={newRoleId || defaultUserRoleId}
                  onChange={(e) => setNewRoleId(e.target.value)}
                  className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md"
                >
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-user-status"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Status
                </label>
                <select
                  id="new-user-status"
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(
                      e.target.value === "inactive" ? "inactive" : "active"
                    )
                  }
                  className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Nonaktif</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submittingCreate}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {submittingCreate ? "Menyimpan..." : "Simpan Akun"}
          </button>
        </form>
      )}

      {filteredUsers.length === 0 ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            {search
              ? "Tidak ada user yang cocok dengan pencarian."
              : "Belum ada data user."}
          </p>
        </div>
      ) : (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                <th className="py-3 px-4 font-label text-label-sm text-light-on-surface">
                  Nama
                </th>
                <th className="py-3 px-4 font-label text-label-sm text-light-on-surface">
                  Email
                </th>
                <th className="py-3 px-4 font-label text-label-sm text-light-on-surface">
                  Role
                </th>
                <th className="py-3 px-4 font-label text-label-sm text-light-on-surface">
                  Status
                </th>
                <th className="py-3 px-4 font-label text-label-sm text-light-on-surface text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => {
                const isSelf = u.id === currentUserId;
                const isBusy = busyId === u.id;
                const isActive = String(u.status).toLowerCase() === "active";

                return (
                  <tr
                    key={u.id}
                    className="border-b border-light-outline-variant last:border-b-0"
                  >
                    <td className="py-3 px-4 font-body text-body-md text-light-on-surface">
                      {u.name}
                      {isSelf && (
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          Anda
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-body text-body-sm text-light-on-surface-variant">
                      {u.email}
                    </td>
                    <td className="py-3 px-4">
                      <label htmlFor={`role-${u.id}`} className="sr-only">
                        Role untuk {u.name}
                      </label>
                      <select
                        id={`role-${u.id}`}
                        disabled={isBusy}
                        value={u.role_id}
                        onChange={(e) =>
                          handleUpdateUser(u.id, { role_id: e.target.value })
                        }
                        className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1 font-body text-body-sm"
                      >
                        {roles.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        disabled={isBusy || isSelf}
                        onClick={() =>
                          handleUpdateUser(u.id, {
                            status: isActive ? "inactive" : "active",
                          })
                        }
                        className={`px-3 py-1 rounded-full font-label text-label-sm disabled:opacity-50 ${
                          isActive
                            ? "bg-light-secondary-container text-light-on-secondary-container"
                            : "bg-light-error-container text-light-on-error-container"
                        }`}
                      >
                        {isActive ? "Aktif" : "Nonaktif"}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        disabled={isBusy || isSelf}
                        onClick={() => setConfirmDelete(u)}
                        className="px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm disabled:opacity-40 hover:opacity-90"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus User"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface-container-lowest rounded-xl max-w-md w-full p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Hapus Akun User?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Anda yakin ingin menghapus akun <strong>{confirmDelete.email}</strong>?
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
                disabled={busyId === confirmDelete.id}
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
