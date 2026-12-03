import React from "react";
import Image from "next/image";
import Link from "next/link";
import { heroContent } from "@/config/site";
import { HeroEditableContent } from "@/lib/site-content";
import { Icon } from "@/components/Icon";

interface HeroSectionProps {
  content?: HeroEditableContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const data: HeroEditableContent = content || {
    badgeDesktop: heroContent.badgeDesktop,
    badgeMobile: heroContent.badgeMobile,
    title: heroContent.title,
    subtitle: heroContent.subtitle,
    primaryCtaLabel: heroContent.primaryCta.label,
    secondaryCtaLabel: heroContent.secondaryCta.label,
    imagePath: heroContent.imagePath,
    imageAlt: heroContent.imageAlt,
  };

  return (
    <section
      id="beranda"
      className="scroll-mt-20 relative py-10 md:py-section-lg bg-light-surface overflow-hidden"
    >
      {/* Decorative geometric shapes */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute -top-16 -left-16 w-64 h-64 rounded-full bg-light-secondary-container opacity-60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute -top-12 -right-12 w-36 h-36 rounded-full bg-light-secondary-container opacity-60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-12 right-12 w-24 h-24 rounded-xl rotate-12 bg-brand-amber opacity-25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute top-36 -left-8 w-20 h-20 rounded-xl rotate-12 bg-brand-magenta opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-8 left-1/3 w-16 h-16 rounded-full bg-brand-magenta opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 md:px-4 md:py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary">
            <span
              className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-light-secondary"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm md:text-label-md">
              <span className="md:hidden">{data.badgeMobile}</span>
              <span className="hidden md:inline">{data.badgeDesktop}</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {data.title}
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 md:pt-2">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full border-2 border-transparent bg-light-primary text-light-on-primary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
            >
              <span>{data.primaryCtaLabel}</span>
              <Icon name="arrow_forward" className="w-4 h-4" />
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-secondary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span>{data.secondaryCtaLabel}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative mt-2 lg:mt-0">
          {/* Expressive geometric framing behind hero image */}
          <div
            aria-hidden="true"
            className="absolute -top-3 -right-3 md:-top-6 md:-right-6 w-20 h-20 md:w-40 md:h-40 rounded-full bg-brand-lime"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 md:-bottom-6 md:-left-6 w-20 h-20 md:w-36 md:h-36 rounded-tl-full bg-brand-magenta"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 -right-8 w-14 h-14 rotate-45 rounded-md bg-brand-violet"
          />

          <div className="relative rounded-xl overflow-hidden border-2 border-light-outline-variant bg-light-surface-container-lowest">
            <Image
              src={data.imagePath || heroContent.imagePath}
              alt={data.imageAlt || heroContent.imageAlt}
              width={1200}
              height={880}
              unoptimized={!(data.imagePath || heroContent.imagePath).startsWith("/images/")}
              className="w-full h-56 sm:h-80 lg:h-[440px] object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
