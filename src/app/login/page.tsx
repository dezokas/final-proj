"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/Icon";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json()) as {
        error?: string;
        user?: { role_name: string };
      };

      if (!res.ok) {
        setError(data.error || "Login gagal.");
        return;
      }

      const roleName = data.user?.role_name || "user";
      if (nextPath && nextPath.startsWith("/")) {
        if (nextPath.startsWith("/dashboard") && roleName !== "admin") {
          router.push("/akun");
        } else {
          router.push(nextPath);
        }
      } else {
        router.push(roleName === "admin" ? "/dashboard" : "/akun");
      }
      router.refresh();
    } catch {
      setError("Gagal menghubungi server. Periksa koneksi Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light-surface flex flex-col justify-center py-12 px-page-margin relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-light-secondary-container opacity-50 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-brand-magenta opacity-15 pointer-events-none"
      />

      <div className="max-w-sm w-full mx-auto relative z-10 flex flex-col gap-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary self-start"
        >
          <Icon name="arrow_back" className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md overflow-hidden border border-light-outline-variant shrink-0">
              <Image
                src={siteConfig.logoPath}
                alt={`Logo ${siteConfig.name}`}
                width={40}
                height={40}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="font-headline text-title-lg text-light-on-surface leading-tight">
                Masuk Dasbor Pengelola
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {siteConfig.name}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="login-email"
                className="font-label text-label-md text-light-on-surface"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="login-password"
                className="font-label text-label-md text-light-on-surface"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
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

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
            >
              <Icon name="login" className="w-4 h-4" />
              <span>{loading ? "Memproses..." : "Masuk"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-light-surface flex items-center justify-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Memuat halaman masuk...
          </p>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
