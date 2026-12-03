import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceItem, servicesContent, siteConfig } from "@/config/site";
import { BrandContent } from "@/lib/site-content";
import { Icon } from "@/components/Icon";

interface FooterProps {
  brand?: BrandContent;
  services?: ServiceItem[];
}

export function Footer({
  brand,
  services = servicesContent.items,
}: FooterProps) {
  const info = brand || siteConfig;
  const logoSrc = info.logoPath || siteConfig.logoPath;
  const whatsappHref = `https://wa.me/${
    info.whatsappNumber || siteConfig.whatsappNumber
  }`;

  const socials = [
    {
      label: `Instagram ${info.name}`,
      icon: "photo_camera" as const,
      href: "#kontak",
    },
    {
      label: `YouTube ${info.name}`,
      icon: "play_circle" as const,
      href: "#kontak",
    },
    {
      label: `WhatsApp ${info.name}`,
      icon: "chat" as const,
      href: whatsappHref,
    },
  ];

  const featuredServices = services.slice(0, 5);

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface pt-12 pb-8 md:pt-14 md:pb-10">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-light-outline/30">
          {/* Kolom 1: Identitas Usaha */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
            <Link
              href="/#beranda"
              className="inline-flex items-center gap-3 self-start rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
            >
              <div className="w-11 h-11 rounded-md overflow-hidden border border-light-outline/30 shrink-0 bg-light-primary-container">
                <Image
                  src={logoSrc}
                  alt={`Logo ${info.name}`}
                  width={44}
                  height={44}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-inverse-on-surface">
                  {info.name}
                </span>
                <span className="font-body text-body-sm text-brand-lime">
                  {info.tagline}
                </span>
              </div>
            </Link>

            <p className="font-body text-body-sm text-light-outline-variant leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="flex items-center gap-3 pt-1">
              {socials.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:bg-brand-magenta transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
                  >
                    <Icon name={social.icon} className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              Navigasi
            </h3>
            <nav aria-label="Navigasi Footer" className="flex flex-col gap-2.5">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-body text-body-sm text-light-outline-variant hover:text-brand-lime transition-colors self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-sm"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/berita"
                className="font-body text-body-sm text-light-outline-variant hover:text-brand-lime transition-colors self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-sm"
              >
                Semua Berita
              </Link>
            </nav>
          </div>

          {/* Kolom 3: Fasilitas & Pengelola */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              Fasilitas &amp; Layanan
            </h3>
            <ul className="flex flex-col gap-2.5">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href="/#layanan"
                    className="font-body text-body-sm text-light-outline-variant hover:text-brand-lime transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-sm"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-brand-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-sm"
                >
                  <Icon name="login" className="w-4 h-4" />
                  <span>Kelola Website</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak & Lokasi */}
          <div className="sm:col-span-2 lg:col-span-3 flex flex-col gap-3.5">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              Kontak &amp; Jam Buka
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="location_on"
                  className="w-4 h-4 text-brand-lime shrink-0 mt-1"
                />
                <span className="font-body text-body-sm text-light-outline-variant">
                  {info.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon
                  name="call"
                  className="w-4 h-4 text-brand-lime shrink-0"
                />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-light-outline-variant hover:text-brand-lime tabular-nums"
                >
                  {info.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon
                  name="mail"
                  className="w-4 h-4 text-brand-lime shrink-0"
                />
                <a
                  href={`mailto:${info.email}`}
                  className="font-body text-body-sm text-light-outline-variant hover:text-brand-lime"
                >
                  {info.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon
                  name="schedule"
                  className="w-4 h-4 text-brand-lime shrink-0"
                />
                <span className="font-body text-body-sm text-light-outline-variant tabular-nums">
                  {info.openingHours}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={info.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-brand-lime hover:underline"
                >
                  <span>Buka di Google Maps</span>
                  <Icon name="open_in_new" className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-body text-body-sm text-light-outline-variant">
            {info.copyright}
          </span>
          <span className="font-mono text-label-sm text-brand-lime">
            {info.locationLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}
