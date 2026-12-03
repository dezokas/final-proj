import { NewsItem, newsSeedData } from "@/config/site";
import { isSheetsConfigured, listRecords } from "@/lib/sheets";
import { NewsRecord } from "@/lib/types";

const DATE_COLORS: NewsItem["dateColor"][] = ["primary", "tertiary", "secondary"];

function formatIndonesianDateLabel(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "TERBARU";
  }
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MEI",
    "JUN",
    "JUL",
    "AGU",
    "SEP",
    "OKT",
    "NOV",
    "DES",
  ];
  const day = String(parsed.getDate()).padStart(2, "0");
  const month = months[parsed.getMonth()];
  const year = parsed.getFullYear();
  return `${day} ${month} ${year}`;
}

function mapRecordToNewsItem(record: NewsRecord, index: number): NewsItem {
  const createdAt = record.created_at || new Date().toISOString();
  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    excerpt: record.excerpt,
    content: record.content,
    thumbnailPath: record.thumbnail_path || "/images/news-futsal.jpg",
    imageAlt: record.title,
    dateLabel: formatIndonesianDateLabel(createdAt),
    dateColor: DATE_COLORS[index % DATE_COLORS.length],
    status: record.status === "published" ? "published" : "draft",
    createdAt,
  };
}

export async function getPublishedNews(limit?: number): Promise<NewsItem[]> {
  if (!isSheetsConfigured()) {
    const fallback = newsSeedData.filter((item) => item.status === "published");
    return limit ? fallback.slice(0, limit) : fallback;
  }

  try {
    const records = await listRecords<NewsRecord>("News");
    const published = records
      .filter((r) => String(r.status).toLowerCase() === "published")
      .sort(
        (a, b) =>
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
      )
      .map(mapRecordToNewsItem);

    return limit ? published.slice(0, limit) : published;
  } catch {
    const fallback = newsSeedData.filter((item) => item.status === "published");
    return limit ? fallback.slice(0, limit) : fallback;
  }
}

export async function getPublishedNewsBySlug(
  slug: string
): Promise<NewsItem | null> {
  const all = await getPublishedNews();
  return all.find((item) => item.slug === slug) || null;
}

export function sanitizeThumbnailUrl(
  rawUrl: string,
  fallback = "/images/news-futsal.jpg"
): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // URL tidak valid
  }

  throw new Error(
    "Link gambar tidak valid. Gunakan URL http(s)://... atau path lokal /images/..."
  );
}

export function normalizeNewsDateInput(rawDate?: string): string | undefined {
  const trimmed = String(rawDate || "").trim();
  if (!trimmed) return undefined;

  // Format dari input date HTML (YYYY-MM-DD): pakai jam 08:00 UTC agar tanggal tidak bergeser di WIB
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const parsed = new Date(`${trimmed}T08:00:00.000Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error("Format tanggal berita tidak valid.");
  }
  return parsed.toISOString();
}
