import React from "react";
import { getPublishedNews } from "@/lib/news";
import { getServicesList } from "@/lib/services";
import { getSiteContent } from "@/lib/site-content";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { NewsSection } from "@/components/NewsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [publishedNews, services, siteContent] = await Promise.all([
    getPublishedNews(3),
    getServicesList(),
    getSiteContent(),
  ]);

  const headers = siteContent.section_headers;

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        brandName={siteContent.brand.name}
        brandSubtitle={siteContent.brand.subtitle}
        logoPath={siteContent.brand.logoPath}
      />
      <main className="flex-1">
        <HeroSection content={siteContent.hero} />
        <AboutSection content={siteContent.about} />
        <ServicesSection
          items={services}
          badge={headers.servicesBadge}
          title={headers.servicesTitle}
          description={headers.servicesDescription}
        />
        <NewsSection
          items={publishedNews}
          badge={headers.newsBadge}
          title={headers.newsTitle}
          ctaLabel={headers.newsCtaLabel}
        />
        <ContactSection
          brand={siteContent.brand}
          badge={headers.contactBadge}
          title={headers.contactTitle}
          mapTitle={headers.mapTitle}
          mapSubtitle={headers.mapSubtitle}
        />
      </main>
      <Footer brand={siteContent.brand} services={services} />
    </div>
  );
}
