import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getPublishedNewsBySlug } from "@/lib/news";
import { getSiteContent } from "@/lib/site-content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";

export const dynamic = "force-dynamic";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await getPublishedNewsBySlug(slug);
  if (!article) {
    return { title: `Berita Tidak Ditemukan — ${siteConfig.name}` };
  }
  return {
    title: `${article.title} — ${siteConfig.name}`,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const [article, siteContent] = await Promise.all([
    getPublishedNewsBySlug(slug),
    getSiteContent(),
  ]);

  if (!article) {
    notFound();
  }

  const paragraphs = article.content.split(/\n\n+/);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        brandName={siteContent.brand.name}
        brandSubtitle={siteContent.brand.subtitle}
        logoPath={siteContent.brand.logoPath}
      />
      <main className="flex-1 py-10 md:py-section-lg bg-light-surface">
        <article className="max-w-4xl mx-auto px-page-margin sm:px-8 flex flex-col gap-6">
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-tertiary self-start"
          >
            <Icon name="arrow_back" className="w-4 h-4" />
            <span>Semua Berita</span>
          </Link>

          <header className="flex flex-col gap-3">
            <span className="font-mono text-label-sm tabular-nums text-light-primary">
              {article.dateLabel}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {article.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {article.excerpt}
            </p>
          </header>

          <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-high">
            <Image
              src={article.thumbnailPath}
              alt={article.imageAlt}
              width={1200}
              height={720}
              unoptimized={!article.thumbnailPath.startsWith("/images/")}
              className="w-full h-64 sm:h-96 object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
      <Footer brand={siteContent.brand} />
    </div>
  );
}
