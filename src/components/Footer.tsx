import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandContent } from "@/lib/site-content";
import { Icon } from "@/components/Icon";

interface FooterProps {
  brand?: BrandContent;
}

export function Footer({ brand }: FooterProps) {
  const info = brand || siteConfig;
  const logoSrc = info.logoPath || siteConfig.logoPath;
  const whatsappHref = `https://wa.me/${info.whatsappNumber || siteConfig.whatsappNumber}`;

  const socials = [
    { label: `Instagram ${info.name}`, icon: "photo_camera" as const, href: "#kontak" },
    { label: `YouTube ${info.name}`, icon: "play_circle" as const, href: "#kontak" },
    { label: `WhatsApp ${info.name}`, icon: "chat" as const, href: whatsappHref },
  ];

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 pb-6 md:pb-8 border-b border-light-outline/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md overflow-hidden border border-light-outline/30 shrink-0 bg-light-primary-container">
              <Image
                src={logoSrc}
                alt={`Logo ${info.name}`}
                width={40}
                height={40}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-inverse-on-surface">
                {info.name}
              </span>
              <span className="font-body text-body-sm text-light-outline-variant">
                {info.tagline}
              </span>
            </div>
          </div>

          <nav aria-label="Navigasi Footer" className="flex flex-wrap gap-4 md:gap-6">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-label text-label-md text-light-inverse-on-surface hover:text-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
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
