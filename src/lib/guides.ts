import type { SiteLocale } from "./i18n-prefix-seo";

export interface GuideDoc {
  slug: string;
  title: string;
  subtitle?: string;
  publishedDate: string;
  disclaimer?: string;
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    table?: { headers: string[]; rows: string[][] };
  }>;
  faqs?: Array<{ q: string; a: string }>;
  sources?: Array<{ label: string; url: string }>;
}

const guideLoaders: Record<string, () => Promise<GuideDoc>> = {
  "field-service-and-dispatch-pricing-2026:en": () =>
    import("../data/guides/field-service-and-dispatch-pricing-2026.en.json").then((m) => m.default as GuideDoc),
  "field-service-and-dispatch-pricing-2026:zh": () =>
    import("../data/guides/field-service-and-dispatch-pricing-2026.zh.json").then((m) => m.default as GuideDoc),
  "cmms-and-preventive-maintenance-cost-2026:en": () =>
    import("../data/guides/cmms-and-preventive-maintenance-cost-2026.en.json").then((m) => m.default as GuideDoc),
  "cmms-and-preventive-maintenance-cost-2026:zh": () =>
    import("../data/guides/cmms-and-preventive-maintenance-cost-2026.zh.json").then((m) => m.default as GuideDoc),
  "equipment-tracking-and-fleet-maintenance-tco-2026:en": () =>
    import("../data/guides/equipment-tracking-and-fleet-maintenance-tco-2026.en.json").then((m) => m.default as GuideDoc),
  "equipment-tracking-and-fleet-maintenance-tco-2026:zh": () =>
    import("../data/guides/equipment-tracking-and-fleet-maintenance-tco-2026.zh.json").then((m) => m.default as GuideDoc),
  "open-source-cmms-dispatch-and-fleet-guide-2026:en": () =>
    import("../data/guides/open-source-cmms-dispatch-and-fleet-guide-2026.en.json").then((m) => m.default as GuideDoc),
  "open-source-cmms-dispatch-and-fleet-guide-2026:zh": () =>
    import("../data/guides/open-source-cmms-dispatch-and-fleet-guide-2026.zh.json").then((m) => m.default as GuideDoc),
};

export async function loadGuideDoc(slug: string, locale: SiteLocale): Promise<GuideDoc | null> {
  const isZh = locale === "zh" || locale === "zh-tw";
  const loader = guideLoaders[`${slug}:${isZh ? "zh" : "en"}`] || guideLoaders[`${slug}:en`];
  if (!loader) return null;
  try {
    return await loader();
  } catch {
    return null;
  }
}
