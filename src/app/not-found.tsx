import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-20 px-page-margin bg-light-surface">
        <div className="max-w-lg w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-4">
          <div className="px-4 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm">
            404
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
            Halaman Tidak Ditemukan
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Maaf, halaman yang Anda cari belum tersedia atau telah dipindahkan.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            <Icon name="arrow_back" className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
