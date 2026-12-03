import { ServiceItem, servicesContent } from "@/config/site";
import { isSheetsConfigured, listRecords } from "@/lib/sheets";
import { ServiceRecord } from "@/lib/types";

const ALLOWED_ICONS = new Set<ServiceItem["icon"]>([
  "sports_soccer",
  "sports_basketball",
  "pool",
  "sports_tennis",
  "school",
  "emoji_events",
  "verified",
  "groups",
  "schedule",
]);

function normalizeAccent(raw: string): ServiceItem["accent"] {
  if (raw === "lime" || raw === "magenta" || raw === "violet") return raw;
  return "violet";
}

function normalizeShape(raw: string): ServiceItem["iconShape"] {
  if (raw === "circle" || raw === "tilt-right" || raw === "tilt-left") {
    return raw;
  }
  return "circle";
}

function accentToSubtitleColor(
  accent: ServiceItem["accent"]
): ServiceItem["subtitleColor"] {
  if (accent === "lime") return "secondary";
  if (accent === "magenta") return "tertiary";
  return "primary";
}

function normalizeIcon(raw: string): ServiceItem["icon"] {
  if (ALLOWED_ICONS.has(raw as ServiceItem["icon"])) {
    return raw as ServiceItem["icon"];
  }
  return "sports_soccer";
}

export async function getServicesList(): Promise<ServiceItem[]> {
  if (!isSheetsConfigured()) {
    return servicesContent.items;
  }

  try {
    const records = await listRecords<ServiceRecord>("Services");
    if (!records || records.length === 0) {
      return servicesContent.items;
    }

    const sorted = [...records].sort(
      (a, b) => Number(a.sort_order || 999) - Number(b.sort_order || 999)
    );

    return sorted.map((record) => {
      const accent = normalizeAccent(String(record.accent || ""));
      return {
        id: record.id,
        icon: normalizeIcon(String(record.icon || "")),
        iconShape: normalizeShape(String(record.icon_shape || "")),
        accent,
        subtitleColor: accentToSubtitleColor(accent),
        title: record.title,
        subtitle: record.subtitle,
        description: record.description,
      };
    });
  } catch {
    return servicesContent.items;
  }
}
