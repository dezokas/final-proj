import React from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function RegisterDisabledPage() {
  return (
    <div className="min-h-screen bg-light-surface flex flex-col justify-center py-12 px-page-margin">
      <div className="max-w-md w-full mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 text-center flex flex-col items-center gap-4">
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Pendaftaran Publik Ditutup
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Pembuatan akun pengelola atau anggota baru hanya dapat dilakukan oleh admin melalui Dashboard.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
          >
            <Icon name="arrow_back" className="w-4 h-4" />
            <span>Beranda</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
          >
            <Icon name="login" className="w-4 h-4" />
            <span>Masuk Dasbor</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
