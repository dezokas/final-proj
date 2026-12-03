import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getPublishedNews } from "@/lib/news";
import { getSiteContent } from "@/lib/site-content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `Berita & Agenda — ${siteConfig.name}`,
  description: `Informasi turnamen, kelas olahraga, dan pengumuman terbaru dari ${siteConfig.name}.`,
};

export default async function NewsListPage() {
  const [publishedNews, siteContent] = await Promise.all([
    getPublishedNews(),
    getSiteContent(),
  ]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        brandName={siteContent.brand.name}
        brandSubtitle={siteContent.brand.subtitle}
        logoPath={siteContent.brand.logoPath}
      />
      <main className="flex-1 py-12 md:py-section-lg bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <Link
              href="/#berita"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary self-start"
            >
              <Icon name="arrow_back" className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </Link>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Semua Berita &amp; Agenda
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
              Kabar turnamen, pembukaan kelas latihan, serta agenda komunitas di {siteConfig.name}.
            </p>
          </div>

          {publishedNews.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Belum ada berita yang dipublikasikan.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {publishedNews.map((article) => (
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
                      <span className="font-mono text-label-sm tabular-nums text-light-primary">
                        {article.dateLabel}
                      </span>
                      <h2 className="font-title text-title-lg text-light-on-surface text-balance">
                        {article.title}
                      </h2>
                    </header>
                    <div className="flex-1">
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {article.excerpt}
                      </p>
                    </div>
                    <footer className="pt-2">
                      <Link
                        href={`/berita/${article.slug}`}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary"
                      >
                        <span>Baca Selengkapnya</span>
                        <Icon name="arrow_forward" className="w-4 h-4" />
                      </Link>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer brand={siteContent.brand} />
    </div>
  );
}
