import React from "react";
import Image from "next/image";
import Link from "next/link";
import { NewsItem, newsSectionContent } from "@/config/site";
import { Icon } from "@/components/Icon";

const dateColorMap: Record<NewsItem["dateColor"], string> = {
  primary: "text-light-primary",
  secondary: "text-light-secondary",
  tertiary: "text-light-tertiary",
};

interface NewsSectionProps {
  items: NewsItem[];
  badge?: string;
  title?: string;
  ctaLabel?: string;
}

export function NewsSection({
  items,
  badge = newsSectionContent.badge,
  title = newsSectionContent.title,
  ctaLabel = newsSectionContent.ctaLabel,
}: NewsSectionProps) {
  return (
    <section
      id="berita"
      className="scroll-mt-20 py-12 md:py-section-lg bg-light-surface-container-low relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-12 left-10 w-24 h-24 rounded-full bg-brand-lime opacity-35 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 relative z-10 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary">
              <span className="font-label text-label-md">{badge}</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {title}
            </h2>
          </div>

          <Link
            href={newsSectionContent.ctaHref}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0 self-start sm:self-auto"
          >
            <Icon name="newspaper" className="w-4 h-4" />
            <span>{ctaLabel}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((article) => (
            <article
              key={article.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full transition-transform duration-state-change ease-state-change hover:-translate-y-1"
            >
              <div className="h-52 relative overflow-hidden bg-light-surface-container-high">
                <Image
                  src={article.thumbnailPath}
                  alt={article.imageAlt}
                  width={640}
                  height={400}
                  unoptimized={!article.thumbnailPath.startsWith("/images/")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 gap-3">
                <header className="flex flex-col gap-1.5">
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      dateColorMap[article.dateColor]
                    }`}
                  >
                    {article.dateLabel}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface text-balance">
                    {article.title}
                  </h3>
                </header>
                <div className="flex-1">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {article.excerpt}
                  </p>
                </div>
                <footer className="pt-2">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                  >
                    <span>Baca Selengkapnya</span>
                    <Icon name="arrow_forward" className="w-4 h-4" />
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
