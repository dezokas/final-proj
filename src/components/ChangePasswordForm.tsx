"use client";

import React, { useState } from "react";

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 6) {
      setError("Password baru minimal 6 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Konfirmasi password baru tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setError(data.error || "Gagal mengganti password.");
        return;
      }
      setSuccess(data.message || "Password berhasil diperbarui.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("Terjadi gangguan koneksi. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="current-password"
          className="font-label text-label-md text-light-on-surface"
        >
          Password Saat Ini
        </label>
        <input
          id="current-password"
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="new-password"
          className="font-label text-label-md text-light-on-surface"
        >
          Password Baru (minimal 6 karakter)
        </label>
        <input
          id="new-password"
          type="password"
          required
          minLength={6}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="confirm-new-password"
          className="font-label text-label-md text-light-on-surface"
        >
          Ulangi Password Baru
        </label>
        <input
          id="confirm-new-password"
          type="password"
          required
          minLength={6}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-md bg-light-error-container text-light-on-error-container font-body text-body-sm"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="p-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-body-sm"
        >
          {success}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="self-start inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
      >
        {loading ? "Menyimpan..." : "Simpan Password Baru"}
      </button>
    </form>
  );
}
