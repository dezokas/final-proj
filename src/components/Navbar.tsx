"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/Icon";

interface NavUser {
  name: string;
  role_name: string;
}

interface NavbarProps {
  brandName?: string;
  brandSubtitle?: string;
  logoPath?: string;
}

export function Navbar({
  brandName = siteConfig.name,
  brandSubtitle = siteConfig.subtitle,
  logoPath = siteConfig.logoPath,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<NavUser | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data: { user?: NavUser | null }) => {
        if (active && data.user) {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {
        // Abaikan jika offline/belum terhubung
      });
    return () => {
      active = false;
    };
  }, []);

  const authHref = currentUser
    ? currentUser.role_name === "admin"
      ? "/dashboard"
      : "/akun"
    : "/login";

  const authLabel = currentUser
    ? currentUser.role_name === "admin"
      ? "Dashboard"
      : "Akun Saya"
    : "Kelola Website";

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        <Link
          href="/#beranda"
          className="flex items-center gap-2.5 md:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-md overflow-hidden border border-light-outline-variant shrink-0 bg-light-primary">
            <Image
              src={logoPath || siteConfig.logoPath}
              alt={`Logo ${brandName}`}
              width={40}
              height={40}
              unoptimized
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-surface leading-none">
              {brandName}
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-primary leading-tight mt-0.5">
              {brandSubtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {siteConfig.navItems.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                idx === 0
                  ? "text-light-primary hover:text-light-tertiary"
                  : "text-light-on-surface-variant hover:text-light-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <Link
            href={authHref}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 md:px-6 md:py-3 rounded-full border-2 border-transparent bg-light-primary text-light-on-primary font-label text-label-md md:text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
          >
            <Icon name="login" className="hidden md:block w-4 h-4" />
            <span>{authLabel}</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Navigasi Mobile"
        className={`${
          mobileOpen ? "flex" : "hidden"
        } md:hidden px-page-margin py-4 bg-light-surface-container-low border-t border-light-outline-variant flex-col gap-3`}
      >
        {siteConfig.navItems.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`py-1.5 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              idx === 0 ? "text-light-primary" : "text-light-on-surface"
            }`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={authHref}
          onClick={() => setMobileOpen(false)}
          className="py-1.5 font-label text-label-lg text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          {authLabel}
        </Link>
      </nav>
    </header>
  );
}
