import type { RateUnit } from "./catalog";
import type { Messages } from "./i18n/en";

export function formatCurrency(amount: number): string {
  if (!Number.isFinite(amount)) return "—";
  if (amount === 0) return "$0";
  if (amount < 10) return `$${amount.toFixed(2)}`;
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatUnitLabel(unit: RateUnit, m: Messages): string {
  switch (unit) {
    case "per_user": return m.unitPerUser;
    case "per_asset": return m.unitPerAsset;
    case "per_vehicle": return m.unitPerVehicle;
    case "flat_tier": return m.unitFlatTier;
    case "open_source": return m.unitOpenSource;
  }
}

export function formatCrewScale(techs: number, assets: number, sites: number, locale: string): string {
  if (locale === "zh") return `${techs} 名技师 · ${assets} 台设备/车辆 · ${sites} 个站点`;
  if (locale === "zh-tw") return `${techs} 名技師 · ${assets} 台設備/車輛 · ${sites} 個站點`;
  return `${techs} ${techs === 1 ? "tech" : "techs"} · ${assets} assets/vehicles · ${sites} ${sites === 1 ? "site" : "sites"}`;
}
