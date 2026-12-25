import rawCatalog from "../data/catalog.json";

export type CategorySlug =
  | "field-service"
  | "cmms-maintenance"
  | "route-dispatch"
  | "equipment-tracking"
  | "fleet-maintenance";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";

export type RateUnit =
  | "per_user"
  | "per_asset"
  | "per_vehicle"
  | "flat_tier"
  | "open_source";

export interface RateBand {
  upTo: number;
  annualMonthly: number;
  monthlyRate: number;
}

export interface RateCard {
  unit: RateUnit;
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  minUsers?: number;
  minAssets?: number;
  freeUpTo?: number;
  freeTier?: boolean;
  bands?: RateBand[];
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface CatalogItem {
  slug: string;
  name: string;
  url: string;
  pricingUrl: string;
  cat: CategorySlug;
  desc: string;
  model: PricingModel;
  rate?: RateCard;
  repo?: string;
  stars?: number;
  license?: string;
  pushedAt?: string;
}

export interface CrewInputs {
  techs: number;
  assets: number;
  sites: number;
  cycle: "annual" | "monthly";
}

export const DEFAULT_INPUTS: CrewInputs = {
  techs: 5,
  assets: 25,
  sites: 2,
  cycle: "annual",
};

export const CATEGORIES: Array<{ slug: CategorySlug; en: string; zh: string }> = [
  { slug: "field-service", en: "Field Service", zh: "现场派单服务" },
  { slug: "cmms-maintenance", en: "CMMS & PM", zh: "设备维护工单" },
  { slug: "route-dispatch", en: "Route & Dispatch", zh: "路线与车队调度" },
  { slug: "equipment-tracking", en: "Equipment & Tools", zh: "工具与设备追踪" },
  { slug: "fleet-maintenance", en: "Fleet & Inspections", zh: "车队维保与巡检" },
];

export const items: CatalogItem[] = (rawCatalog as { items: CatalogItem[] }).items;
export const bySlug = new Map<string, CatalogItem>(items.map((x) => [x.slug, x]));
export const pricedItems = items.filter((x) => Boolean(x.rate));
export const commercialItems = items.filter((x) => x.model !== "oss" && Boolean(x.rate));
export const ossItems = items.filter((x) => x.model === "oss");

export function safeExternalHref(url: string | undefined): string {
  if (!url) return "#";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "#";
  } catch {
    return "#";
  }
}

export function estimateMonthlyCost(item: CatalogItem, inputs: CrewInputs): number | null {
  const r = item.rate;
  if (!r) return null;
  if (r.unit === "open_source") return 0;
  const pick = (b: { annualMonthly: number; monthlyRate: number }) =>
    inputs.cycle === "annual" ? b.annualMonthly : b.monthlyRate;

  if (r.unit === "per_user") {
    const billable = r.freeUpTo ? Math.max(0, inputs.techs - r.freeUpTo) : inputs.techs;
    const qty = billable > 0 ? Math.max(billable, r.minUsers || 1) : 0;
    return Math.round(qty * pick(r) * 100) / 100;
  }
  if (r.unit === "per_asset" || r.unit === "per_vehicle") {
    const billable = r.freeUpTo ? Math.max(0, inputs.assets - r.freeUpTo) : inputs.assets;
    const qty = billable > 0 ? Math.max(billable, r.minAssets || 1) : 0;
    return Math.round(qty * pick(r) * 100) / 100;
  }
  if (r.unit === "flat_tier") {
    const bands = r.bands || [];
    if (bands.length) {
      const matched = bands.find((b) => inputs.techs <= b.upTo) || bands[bands.length - 1];
      return Math.round(pick(matched) * 100) / 100;
    }
    return Math.round(pick(r) * 100) / 100;
  }
  return pick(r);
}

export function computeMedianMonthly(list: CatalogItem[], inputs: CrewInputs): {
  median: number;
  lowest: { name: string; cost: number } | null;
} {
  const vals = list
    .filter((x) => x.model !== "oss" && x.rate)
    .map((x) => ({ name: x.name, cost: estimateMonthlyCost(x, inputs) }))
    .filter((x): x is { name: string; cost: number } => x.cost !== null && x.cost > 0)
    .sort((a, b) => a.cost - b.cost);
  if (!vals.length) return { median: 0, lowest: null };
  const mid = Math.floor(vals.length / 2);
  const median = vals.length % 2 === 1 ? vals[mid].cost : (vals[mid - 1].cost + vals[mid].cost) / 2;
  return { median: Math.round(median), lowest: vals[0] };
}

export function categoryCounts(): Record<CategorySlug, number> {
  const out: Record<CategorySlug, number> = {
    "field-service": 0,
    "cmms-maintenance": 0,
    "route-dispatch": 0,
    "equipment-tracking": 0,
    "fleet-maintenance": 0,
  };
  for (const it of items) out[it.cat] = (out[it.cat] || 0) + 1;
  return out;
}
