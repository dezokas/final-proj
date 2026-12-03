import {
  aboutContent,
  contactContent,
  heroContent,
  HighlightItem,
  newsSectionContent,
  servicesContent,
  siteConfig,
} from "@/config/site";
import { isSheetsConfigured, listRecords } from "@/lib/sheets";
import { SiteContentRecord } from "@/lib/types";

export interface BrandContent {
  name: string;
  subtitle: string;
  tagline: string;
  logoPath: string;
  locationLabel: string;
  address: string;
  addressShort: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  openingHours: string;
  googleMapsEmbedUrl: string;
  googleMapsLink: string;
  copyright: string;
}

export interface HeroEditableContent {
  badgeDesktop: string;
  badgeMobile: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imagePath: string;
  imageAlt: string;
}

export interface AboutEditableContent {
  badge: string;
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  highlights: HighlightItem[];
}

export interface SectionHeadersContent {
  servicesBadge: string;
  servicesTitle: string;
  servicesDescription: string;
  newsBadge: string;
  newsTitle: string;
  newsCtaLabel: string;
  contactBadge: string;
  contactTitle: string;
  mapTitle: string;
  mapSubtitle: string;
}

export interface FullSiteContent {
  brand: BrandContent;
  hero: HeroEditableContent;
  about: AboutEditableContent;
  section_headers: SectionHeadersContent;
}

export function getDefaultSiteContent(): FullSiteContent {
  return {
    brand: {
      name: siteConfig.name,
      subtitle: siteConfig.subtitle,
      tagline: siteConfig.tagline,
      logoPath: siteConfig.logoPath,
      locationLabel: siteConfig.locationLabel,
      address: siteConfig.address,
      addressShort: siteConfig.addressShort,
      phone: siteConfig.phone,
      whatsappNumber: siteConfig.whatsappNumber,
      email: siteConfig.email,
      openingHours: siteConfig.openingHours,
      googleMapsEmbedUrl: siteConfig.googleMapsEmbedUrl,
      googleMapsLink: siteConfig.googleMapsLink,
      copyright: siteConfig.copyright,
    },
    hero: {
      badgeDesktop: heroContent.badgeDesktop,
      badgeMobile: heroContent.badgeMobile,
      title: heroContent.title,
      subtitle: heroContent.subtitle,
      primaryCtaLabel: heroContent.primaryCta.label,
      secondaryCtaLabel: heroContent.secondaryCta.label,
      imagePath: heroContent.imagePath,
      imageAlt: heroContent.imageAlt,
    },
    about: {
      badge: aboutContent.badge,
      title: aboutContent.title,
      description: aboutContent.description,
      imagePath: aboutContent.imagePath,
      imageAlt: aboutContent.imageAlt,
      highlights: aboutContent.highlights,
    },
    section_headers: {
      servicesBadge: servicesContent.badge,
      servicesTitle: servicesContent.title,
      servicesDescription: servicesContent.description,
      newsBadge: newsSectionContent.badge,
      newsTitle: newsSectionContent.title,
      newsCtaLabel: newsSectionContent.ctaLabel,
      contactBadge: contactContent.badge,
      contactTitle: contactContent.title,
      mapTitle: contactContent.mapTitle,
      mapSubtitle: contactContent.mapSubtitle,
    },
  };
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return { ...fallback, ...parsed };
    }
  } catch {
    // Abaikan JSON rusak
  }
  return fallback;
}

export async function getSiteContent(): Promise<FullSiteContent> {
  const defaults = getDefaultSiteContent();
  if (!isSheetsConfigured()) {
    return defaults;
  }

  try {
    const rows = await listRecords<SiteContentRecord>("SiteContent");
    if (!rows || rows.length === 0) {
      return defaults;
    }

    const byKey = new Map(rows.map((r) => [String(r.id || r.section), r.data]));

    return {
      brand: byKey.has("brand")
        ? safeJsonParse(byKey.get("brand") || "", defaults.brand)
        : defaults.brand,
      hero: byKey.has("hero")
        ? safeJsonParse(byKey.get("hero") || "", defaults.hero)
        : defaults.hero,
      about: byKey.has("about")
        ? safeJsonParse(byKey.get("about") || "", defaults.about)
        : defaults.about,
      section_headers: byKey.has("section_headers")
        ? safeJsonParse(
            byKey.get("section_headers") || "",
            defaults.section_headers
          )
        : defaults.section_headers,
    };
  } catch {
    return defaults;
  }
}
