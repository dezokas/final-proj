"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SafeUser } from "@/lib/types";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";
import { Icon } from "@/components/Icon";

export function AkunClient({ user }: { user: SafeUser }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="max-w-3xl mx-auto px-page-margin sm:px-8 py-10 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary mb-2"
          >
            <Icon name="arrow_back" className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
            Profil Akun
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {user.role_name === "admin" && (
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-label-md"
            >
              Buka Dashboard Admin
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container"
          >
            Keluar
          </button>
        </div>
      </div>

      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-3">
        <h2 className="font-title text-title-lg text-light-on-surface">
          Informasi Pengguna
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <span className="font-label text-label-sm text-light-on-surface-variant block">
              Nama
            </span>
            <span className="font-body text-body-md text-light-on-surface">
              {user.name}
            </span>
          </div>
          <div>
            <span className="font-label text-label-sm text-light-on-surface-variant block">
              Email
            </span>
            <span className="font-body text-body-md text-light-on-surface">
              {user.email}
            </span>
          </div>
          <div>
            <span className="font-label text-label-sm text-light-on-surface-variant block">
              Role
            </span>
            <span className="inline-block mt-0.5 px-3 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm uppercase">
              {user.role_name}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4">
        <h2 className="font-title text-title-lg text-light-on-surface">
          Ganti Password
        </h2>
        <ChangePasswordForm />
      </section>
    </div>
  );
}
