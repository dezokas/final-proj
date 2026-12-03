"use client";

import React, { useState } from "react";
import { contactContent, siteConfig } from "@/config/site";
import { BrandContent } from "@/lib/site-content";
import { Icon } from "@/components/Icon";

interface ContactSectionProps {
  brand?: BrandContent;
  badge?: string;
  title?: string;
  mapTitle?: string;
  mapSubtitle?: string;
}

export function ContactSection({
  brand,
  badge = contactContent.badge,
  title = contactContent.title,
  mapTitle = contactContent.mapTitle,
  mapSubtitle = contactContent.mapSubtitle,
}: ContactSectionProps) {
  const info = brand || siteConfig;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [waRedirectUrl, setWaRedirectUrl] = useState("");

  const waDigits = (
    info.whatsappNumber || siteConfig.whatsappNumber
  ).replace(/\D/g, "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanContact || !cleanMessage) return;

    const text = [
      `Halo ${info.name},`,
      "",
      `Nama: ${cleanName}`,
      `Kontak: ${cleanContact}`,
      "Pesan:",
      cleanMessage,
    ].join("\n");

    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`;
    setWaRedirectUrl(url);
    setSubmitted(true);
    setName("");
    setContact("");
    setMessage("");

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = url;
    }
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-20 py-12 md:py-section-lg bg-light-surface relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden md:block absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-brand-lime opacity-25 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 relative z-10 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-light-primary text-light-on-primary">
            <span className="font-label text-label-md">{badge}</span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info + Form */}
          <div className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <Icon name="location_on" className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Alamat
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {info.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <Icon name="call" className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Telepon / WhatsApp
                  </span>
                  <a
                    href={`https://wa.me/${info.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary tabular-nums"
                  >
                    {info.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-light-tertiary text-light-on-tertiary flex items-center justify-center shrink-0">
                  <Icon name="mail" className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email
                  </span>
                  <a
                    href={`mailto:${info.email}`}
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
                  >
                    {info.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-light-surface-container-high text-light-primary flex items-center justify-center shrink-0">
                  <Icon name="schedule" className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Jam Buka
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {info.openingHours}
                  </span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Contoh: Ahmad Fauzi"
                    className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-info"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Email / WhatsApp
                  </label>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-light-outline flex items-center pointer-events-none"
                    >
                      <Icon name="mail" className="w-4 h-4" />
                    </span>
                    <input
                      id="contact-info"
                      name="contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="nama@email.com"
                      className="w-full h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-message"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Pesan atau Kebutuhan Sewa
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Tulis jadwal atau fasilitas yang ingin Anda tanyakan..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full border-2 border-transparent bg-light-primary text-light-on-primary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime shrink-0"
                >
                  <span>Kirim Pesan</span>
                  <Icon name="send" className="w-4 h-4" />
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="inline-flex flex-wrap items-center gap-1.5 font-label text-label-md text-light-secondary"
                  >
                    <Icon name="check_circle" className="w-4 h-4 shrink-0" />
                    <span>Mengalihkan ke WhatsApp...</span>
                    {waRedirectUrl && (
                      <a
                        href={waRedirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-light-primary hover:text-light-tertiary"
                      >
                        Buka WhatsApp
                      </a>
                    )}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Right: Google Maps Embed */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col min-h-[340px] lg:min-h-[460px]">
            <iframe
              title={`Peta lokasi ${info.name} di ${info.locationLabel}`}
              src={info.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[280px] lg:min-h-[420px] border-0"
            />
            <div className="sm:absolute sm:bottom-5 sm:left-5 sm:right-5 bg-light-surface-container-lowest border-t sm:border border-light-outline-variant sm:rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <Icon name="pin_drop" className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    {mapTitle}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {mapSubtitle}
                  </span>
                </div>
              </div>
              <a
                href={info.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md shrink-0 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Buka Peta</span>
                <Icon name="open_in_new" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
