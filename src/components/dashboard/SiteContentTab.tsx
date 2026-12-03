"use client";

import React, { useEffect, useState } from "react";
import { FullSiteContent } from "@/lib/site-content";
import { HighlightItem } from "@/config/site";

interface SiteContentTabProps {
  content: FullSiteContent;
  setupError: string | null;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

const INPUT_CLASS =
  "w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20";

const TEXTAREA_CLASS =
  "w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20";

type SectionSubTab = "hero" | "about" | "headers" | "brand";

export function SiteContentTab({
  content,
  setupError,
  onRefresh,
  onNotify,
}: SiteContentTabProps) {
  const [subTab, setSubTab] = useState<SectionSubTab>("hero");
  const [hero, setHero] = useState(content.hero);
  const [about, setAbout] = useState(content.about);
  const [headers, setHeaders] = useState(content.section_headers);
  const [brand, setBrand] = useState(content.brand);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setHero(content.hero);
    setAbout(content.about);
    setHeaders(content.section_headers);
    setBrand(content.brand);
  }, [content]);

  const saveSection = async (
    section: keyof FullSiteContent,
    data: unknown,
    label: string
  ) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify(json.error || `Gagal menyimpan ${label}.`, true);
        return;
      }
      onNotify(`${label} berhasil disimpan.`);
      await onRefresh();
    } catch {
      onNotify(`Gagal menghubungi server saat menyimpan ${label}.`, true);
    } finally {
      setSaving(false);
    }
  };

  const updateHighlight = (
    idx: number,
    field: keyof HighlightItem,
    value: string
  ) => {
    setAbout((prev) => ({
      ...prev,
      highlights: prev.highlights.map((h, i) =>
        i === idx ? { ...h, [field]: value } : h
      ),
    }));
  };

  const subTabs: { key: SectionSubTab; label: string }[] = [
    { key: "hero", label: "Hero (Atas)" },
    { key: "about", label: "Tentang Kami" },
    { key: "headers", label: "Judul Section" },
    { key: "brand", label: "Identitas, Kontak & Peta" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-title text-title-lg text-light-on-surface">
          Konten Website Lainnya
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Ubah teks, link gambar, kontak, peta, hingga footer yang tampil di halaman utama website.
        </p>
      </div>

      {setupError && (
        <div className="p-4 rounded-xl bg-light-surface-container border border-light-outline-variant font-body text-body-sm text-light-on-surface">
          <strong>Info Apps Script:</strong> Pastikan <code>code.gs</code> &amp;{" "}
          <code>setup.gs</code> terbaru sudah disalin ke Google Apps Script, jalankan{" "}
          <code>initTables()</code> sekali, lalu lakukan{" "}
          <em>Deploy → Manage deployments → Edit → New version → Deploy</em> agar perubahan konten tersimpan ke Spreadsheet.
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {subTabs.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setSubTab(item.key)}
            className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
              subTab === item.key
                ? "bg-light-secondary-container text-light-on-secondary-container border border-light-secondary"
                : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 1. HERO */}
      {subTab === "hero" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("hero", hero, "Hero Section");
          }}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4"
        >
          <h3 className="font-title text-title-md text-light-on-surface">
            Edit Hero Section
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="hero-badge-d" className="font-label text-label-md">
                Badge Atas (Desktop)
              </label>
              <input
                id="hero-badge-d"
                type="text"
                required
                value={hero.badgeDesktop}
                onChange={(e) =>
                  setHero((p) => ({ ...p, badgeDesktop: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hero-badge-m" className="font-label text-label-md">
                Badge Atas (Mobile)
              </label>
              <input
                id="hero-badge-m"
                type="text"
                required
                value={hero.badgeMobile}
                onChange={(e) =>
                  setHero((p) => ({ ...p, badgeMobile: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="hero-title" className="font-label text-label-md">
              Judul Utama (Headline)
            </label>
            <input
              id="hero-title"
              type="text"
              required
              value={hero.title}
              onChange={(e) => setHero((p) => ({ ...p, title: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="hero-sub" className="font-label text-label-md">
              Subjudul Deskripsi
            </label>
            <textarea
              id="hero-sub"
              rows={3}
              required
              value={hero.subtitle}
              onChange={(e) =>
                setHero((p) => ({ ...p, subtitle: e.target.value }))
              }
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="hero-cta1" className="font-label text-label-md">
                Teks Tombol Utama
              </label>
              <input
                id="hero-cta1"
                type="text"
                required
                value={hero.primaryCtaLabel}
                onChange={(e) =>
                  setHero((p) => ({ ...p, primaryCtaLabel: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hero-cta2" className="font-label text-label-md">
                Teks Tombol Kedua
              </label>
              <input
                id="hero-cta2"
                type="text"
                required
                value={hero.secondaryCtaLabel}
                onChange={(e) =>
                  setHero((p) => ({ ...p, secondaryCtaLabel: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="hero-img" className="font-label text-label-md">
                Link Gambar Utama
              </label>
              <input
                id="hero-img"
                type="text"
                required
                value={hero.imagePath}
                onChange={(e) =>
                  setHero((p) => ({ ...p, imagePath: e.target.value }))
                }
                placeholder="https://... atau /images/hero-arena.jpg"
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hero-alt" className="font-label text-label-md">
                Deskripsi Gambar (Alt Text)
              </label>
              <input
                id="hero-alt"
                type="text"
                required
                value={hero.imageAlt}
                onChange={(e) =>
                  setHero((p) => ({ ...p, imageAlt: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Hero Section"}
          </button>
        </form>
      )}

      {/* 2. ABOUT */}
      {subTab === "about" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("about", about, "Bagian Tentang Kami");
          }}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4"
        >
          <h3 className="font-title text-title-md text-light-on-surface">
            Edit Tentang Kami (About)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="about-badge" className="font-label text-label-md">
                Badge Section
              </label>
              <input
                id="about-badge"
                type="text"
                required
                value={about.badge}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, badge: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="about-title" className="font-label text-label-md">
                Judul Tentang Kami
              </label>
              <input
                id="about-title"
                type="text"
                required
                value={about.title}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, title: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="about-desc" className="font-label text-label-md">
              Deskripsi Tentang Usaha
            </label>
            <textarea
              id="about-desc"
              rows={3}
              required
              value={about.description}
              onChange={(e) =>
                setAbout((p) => ({ ...p, description: e.target.value }))
              }
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="about-img" className="font-label text-label-md">
                Link Gambar Tentang Kami
              </label>
              <input
                id="about-img"
                type="text"
                required
                value={about.imagePath}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, imagePath: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="about-alt" className="font-label text-label-md">
                Deskripsi Gambar (Alt Text)
              </label>
              <input
                id="about-alt"
                type="text"
                required
                value={about.imageAlt}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, imageAlt: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface">
              3 Kartu Keunggulan
            </span>
            {about.highlights.map((h, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-3"
              >
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`hl-title-${idx}`}
                    className="font-label text-label-sm"
                  >
                    Judul Keunggulan #{idx + 1}
                  </label>
                  <input
                    id={`hl-title-${idx}`}
                    type="text"
                    required
                    value={h.title}
                    onChange={(e) =>
                      updateHighlight(idx, "title", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`hl-desc-${idx}`}
                    className="font-label text-label-sm"
                  >
                    Penjelasan #{idx + 1}
                  </label>
                  <input
                    id={`hl-desc-${idx}`}
                    type="text"
                    required
                    value={h.description}
                    onChange={(e) =>
                      updateHighlight(idx, "description", e.target.value)
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Tentang Kami"}
          </button>
        </form>
      )}

      {/* 3. HEADERS */}
      {subTab === "headers" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("section_headers", headers, "Judul Section");
          }}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5"
        >
          <h3 className="font-title text-title-md text-light-on-surface">
            Edit Judul Section (Layanan, Berita, Kontak)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-srv-badge" className="font-label text-label-md">
                Badge Layanan
              </label>
              <input
                id="hdr-srv-badge"
                type="text"
                required
                value={headers.servicesBadge}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, servicesBadge: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-srv-title" className="font-label text-label-md">
                Judul Section Layanan
              </label>
              <input
                id="hdr-srv-title"
                type="text"
                required
                value={headers.servicesTitle}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, servicesTitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="hdr-srv-desc" className="font-label text-label-md">
              Subjudul Section Layanan
            </label>
            <textarea
              id="hdr-srv-desc"
              rows={2}
              required
              value={headers.servicesDescription}
              onChange={(e) =>
                setHeaders((p) => ({
                  ...p,
                  servicesDescription: e.target.value,
                }))
              }
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-news-badge" className="font-label text-label-md">
                Badge Berita
              </label>
              <input
                id="hdr-news-badge"
                type="text"
                required
                value={headers.newsBadge}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, newsBadge: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-news-title" className="font-label text-label-md">
                Judul Section Berita
              </label>
              <input
                id="hdr-news-title"
                type="text"
                required
                value={headers.newsTitle}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, newsTitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-news-cta" className="font-label text-label-md">
                Teks Tombol Berita
              </label>
              <input
                id="hdr-news-cta"
                type="text"
                required
                value={headers.newsCtaLabel}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, newsCtaLabel: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-cnt-badge" className="font-label text-label-md">
                Badge Kontak
              </label>
              <input
                id="hdr-cnt-badge"
                type="text"
                required
                value={headers.contactBadge}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, contactBadge: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-cnt-title" className="font-label text-label-md">
                Judul Section Kontak
              </label>
              <input
                id="hdr-cnt-title"
                type="text"
                required
                value={headers.contactTitle}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, contactTitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-map-title" className="font-label text-label-md">
                Judul Kartu Peta
              </label>
              <input
                id="hdr-map-title"
                type="text"
                required
                value={headers.mapTitle}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, mapTitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="hdr-map-sub" className="font-label text-label-md">
                Subjudul Kartu Peta
              </label>
              <input
                id="hdr-map-sub"
                type="text"
                required
                value={headers.mapSubtitle}
                onChange={(e) =>
                  setHeaders((p) => ({ ...p, mapSubtitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Judul Section"}
          </button>
        </form>
      )}

      {/* 4. BRAND / CONTACT / MAPS / FOOTER */}
      {subTab === "brand" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("brand", brand, "Identitas, Kontak & Peta");
          }}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4"
        >
          <h3 className="font-title text-title-md text-light-on-surface">
            Edit Identitas, Kontak, Google Maps &amp; Footer
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="brand-name" className="font-label text-label-md">
                Nama Usaha
              </label>
              <input
                id="brand-name"
                type="text"
                required
                value={brand.name}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, name: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-sub" className="font-label text-label-md">
                Subjudul Navbar
              </label>
              <input
                id="brand-sub"
                type="text"
                required
                value={brand.subtitle}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, subtitle: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-logo" className="font-label text-label-md">
                Link Logo
              </label>
              <input
                id="brand-logo"
                type="text"
                required
                value={brand.logoPath}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, logoPath: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="brand-addr" className="font-label text-label-md">
                Alamat Lengkap
              </label>
              <input
                id="brand-addr"
                type="text"
                required
                value={brand.address}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, address: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-hours" className="font-label text-label-md">
                Jam Operasional
              </label>
              <input
                id="brand-hours"
                type="text"
                required
                value={brand.openingHours}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, openingHours: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-phone" className="font-label text-label-md">
                Telepon / WhatsApp (Tampil)
              </label>
              <input
                id="brand-phone"
                type="text"
                required
                value={brand.phone}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, phone: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-wa" className="font-label text-label-md">
                Nomor WhatsApp (Format 628xxx)
              </label>
              <input
                id="brand-wa"
                type="text"
                required
                value={brand.whatsappNumber}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, whatsappNumber: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-email" className="font-label text-label-md">
                Email Kontak
              </label>
              <input
                id="brand-email"
                type="email"
                required
                value={brand.email}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, email: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-loc" className="font-label text-label-md">
                Label Lokasi Footer
              </label>
              <input
                id="brand-loc"
                type="text"
                required
                value={brand.locationLabel}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, locationLabel: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="brand-map-link" className="font-label text-label-md">
                Link Google Maps (Tombol Buka Peta)
              </label>
              <input
                id="brand-map-link"
                type="text"
                required
                value={brand.googleMapsLink}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, googleMapsLink: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-map-embed" className="font-label text-label-md">
                URL Embed Google Maps (Iframe)
              </label>
              <input
                id="brand-map-embed"
                type="text"
                required
                value={brand.googleMapsEmbedUrl}
                onChange={(e) =>
                  setBrand((p) => ({
                    ...p,
                    googleMapsEmbedUrl: e.target.value,
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="brand-tagline" className="font-label text-label-md">
                Tagline Footer
              </label>
              <input
                id="brand-tagline"
                type="text"
                required
                value={brand.tagline}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, tagline: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="brand-copy" className="font-label text-label-md">
                Teks Copyright Footer
              </label>
              <input
                id="brand-copy"
                type="text"
                required
                value={brand.copyright}
                onChange={(e) =>
                  setBrand((p) => ({ ...p, copyright: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Identitas & Kontak"}
          </button>
        </form>
      )}
    </div>
  );
}
