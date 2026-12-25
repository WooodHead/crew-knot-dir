import type { CategorySlug } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  title: string;
  titleZh: string;
  leftSlug: string;
  rightSlug: string;
  cat: CategorySlug;
  techs: number;
  assets: number;
  sites: number;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  titleZh: string;
  cat: CategorySlug;
  techs: number;
  assets: number;
  sites: number;
  cycle: "annual" | "monthly";
  note: string;
}

export interface GuideMeta {
  slug: string;
  title: string;
  titleZh: string;
  desc: string;
  descZh: string;
  publishedDate: string;
  cat: CategorySlug;
}

export const COMPARE_PAIRS: ComparePair[] = [
  // field-service (7)
  { slug: "servicem8-vs-tradify", title: "ServiceM8 vs Tradify", titleZh: "ServiceM8 与 Tradify 对比", leftSlug: "servicem8", rightSlug: "tradify", cat: "field-service", techs: 5, assets: 10, sites: 1 },
  { slug: "gorilladesk-vs-kickserv", title: "GorillaDesk vs Kickserv", titleZh: "GorillaDesk 与 Kickserv 对比", leftSlug: "gorilladesk", rightSlug: "kickserv", cat: "field-service", techs: 5, assets: 10, sites: 1 },
  { slug: "gorilladesk-vs-fieldwork", title: "GorillaDesk vs Fieldwork", titleZh: "GorillaDesk 与 Fieldwork 对比", leftSlug: "gorilladesk", rightSlug: "fieldwork", cat: "field-service", techs: 5, assets: 10, sites: 1 },
  { slug: "servicem8-vs-zoho-fsm", title: "ServiceM8 vs Zoho FSM", titleZh: "ServiceM8 与 Zoho FSM 对比", leftSlug: "servicem8", rightSlug: "zoho-fsm", cat: "field-service", techs: 5, assets: 10, sites: 1 },
  { slug: "zenmaid-vs-clean-guru", title: "ZenMaid vs CleanGuru", titleZh: "ZenMaid 与 CleanGuru 对比", leftSlug: "zenmaid", rightSlug: "clean-guru", cat: "field-service", techs: 5, assets: 10, sites: 2 },
  { slug: "dynamics-fs-vs-smart-service", title: "Dynamics 365 Field Service vs Smart Service", titleZh: "Dynamics 365 现场服务与 Smart Service 对比", leftSlug: "dynamics-fs", rightSlug: "smart-service", cat: "field-service", techs: 10, assets: 25, sites: 2 },
  { slug: "razor-sync-vs-kickserv", title: "RazorSync vs Kickserv", titleZh: "RazorSync 与 Kickserv 对比", leftSlug: "razor-sync", rightSlug: "kickserv", cat: "field-service", techs: 5, assets: 10, sites: 1 },

  // cmms-maintenance (7)
  { slug: "maintainx-vs-upkeep", title: "MaintainX vs UpKeep", titleZh: "MaintainX 与 UpKeep 对比", leftSlug: "maintainx", rightSlug: "upkeep", cat: "cmms-maintenance", techs: 5, assets: 25, sites: 2 },
  { slug: "maintainx-vs-fiix", title: "MaintainX vs Fiix CMMS", titleZh: "MaintainX 与 Fiix CMMS 对比", leftSlug: "maintainx", rightSlug: "fiix", cat: "cmms-maintenance", techs: 5, assets: 30, sites: 2 },
  { slug: "maintainx-vs-coast", title: "MaintainX vs Coast", titleZh: "MaintainX 与 Coast 对比", leftSlug: "maintainx", rightSlug: "coast", cat: "cmms-maintenance", techs: 5, assets: 25, sites: 1 },
  { slug: "upkeep-vs-zoidii", title: "UpKeep vs Zoidii", titleZh: "UpKeep 与 Zoidii 对比", leftSlug: "upkeep", rightSlug: "zoidii", cat: "cmms-maintenance", techs: 10, assets: 50, sites: 2 },
  { slug: "maintain-ly-vs-oxmaint", title: "Maintainly vs Oxmaint", titleZh: "Maintainly 与 Oxmaint 对比", leftSlug: "maintain-ly", rightSlug: "oxmaint", cat: "cmms-maintenance", techs: 5, assets: 25, sites: 2 },
  { slug: "e-workplace-vs-flowpath", title: "eWorkOrders vs FlowPath", titleZh: "eWorkOrders 与 FlowPath 对比", leftSlug: "e-workplace", rightSlug: "flowpath", cat: "cmms-maintenance", techs: 10, assets: 100, sites: 3 },
  { slug: "maintainx-vs-atlas-cmms", title: "MaintainX vs Atlas CMMS OSS", titleZh: "MaintainX 与 Atlas CMMS 开源对比", leftSlug: "maintainx", rightSlug: "atlas-cmms", cat: "cmms-maintenance", techs: 10, assets: 50, sites: 2 },

  // route-dispatch (6)
  { slug: "optimoroute-vs-upper-route", title: "OptimoRoute vs Upper Route Planner", titleZh: "OptimoRoute 与 Upper 路线对比", leftSlug: "optimoroute", rightSlug: "upper-route", cat: "route-dispatch", techs: 5, assets: 5, sites: 1 },
  { slug: "detrack-vs-easy-routes", title: "Detrack vs EasyRoutes", titleZh: "Detrack 与 EasyRoutes 对比", leftSlug: "detrack", rightSlug: "easy-routes", cat: "route-dispatch", techs: 5, assets: 5, sites: 1 },
  { slug: "smartroutes-vs-circuit-teams", title: "SmartRoutes vs Spoke Dispatch", titleZh: "SmartRoutes 与 Spoke Dispatch 对比", leftSlug: "smartroutes", rightSlug: "circuit-teams", cat: "route-dispatch", techs: 5, assets: 5, sites: 1 },
  { slug: "quartix-vs-linxup", title: "Quartix vs Linxup", titleZh: "Quartix 与 Linxup 对比", leftSlug: "quartix", rightSlug: "linxup", cat: "route-dispatch", techs: 10, assets: 10, sites: 2 },
  { slug: "linxup-vs-bouncie", title: "Linxup vs Bouncie", titleZh: "Linxup 与 Bouncie 对比", leftSlug: "linxup", rightSlug: "bouncie", cat: "route-dispatch", techs: 5, assets: 5, sites: 1 },
  { slug: "traccar-vs-fleetbase", title: "Traccar OSS vs Fleetbase OSS", titleZh: "Traccar 与 Fleetbase 开源对比", leftSlug: "traccar", rightSlug: "fleetbase", cat: "route-dispatch", techs: 10, assets: 25, sites: 2 },

  // equipment-tracking (5)
  { slug: "sortly-vs-reftab", title: "Sortly vs Reftab", titleZh: "Sortly 与 Reftab 对比", leftSlug: "sortly", rightSlug: "reftab", cat: "equipment-tracking", techs: 5, assets: 200, sites: 2 },
  { slug: "booqable-vs-ezrentout", title: "Booqable vs EZRentOut", titleZh: "Booqable 与 EZRentOut 对比", leftSlug: "booqable", rightSlug: "ezrentout", cat: "equipment-tracking", techs: 5, assets: 200, sites: 2 },
  { slug: "ezoffice-vs-blue-tally", title: "EZOfficeInventory vs BlueTally", titleZh: "EZOfficeInventory 与 BlueTally 对比", leftSlug: "ezoffice", rightSlug: "blue-tally", cat: "equipment-tracking", techs: 10, assets: 300, sites: 2 },
  { slug: "go-codes-vs-shelf-cloud", title: "GoCodes vs Shelf", titleZh: "GoCodes 与 Shelf 对比", leftSlug: "go-codes", rightSlug: "shelf-cloud", cat: "equipment-tracking", techs: 5, assets: 200, sites: 1 },
  { slug: "snipe-it-vs-inventree", title: "Snipe-IT vs InvenTree", titleZh: "Snipe-IT 与 InvenTree 开源对比", leftSlug: "snipe-it", rightSlug: "inventree", cat: "equipment-tracking", techs: 10, assets: 500, sites: 2 },

  // fleet-maintenance (5)
  { slug: "fleetio-vs-rta-fleet", title: "Fleetio vs RTA Fleet", titleZh: "Fleetio 与 RTA Fleet 对比", leftSlug: "fleetio", rightSlug: "rta-fleet", cat: "fleet-maintenance", techs: 5, assets: 25, sites: 2 },
  { slug: "fleetio-vs-simply-fleet", title: "Fleetio vs Simply Fleet", titleZh: "Fleetio 与 Simply Fleet 对比", leftSlug: "fleetio", rightSlug: "simply-fleet", cat: "fleet-maintenance", techs: 3, assets: 15, sites: 1 },
  { slug: "shopmonkey-vs-tekmetric", title: "Shopmonkey vs Tekmetric", titleZh: "Shopmonkey 与 Tekmetric 对比", leftSlug: "shopmonkey", rightSlug: "tekmetric", cat: "fleet-maintenance", techs: 6, assets: 20, sites: 1 },
  { slug: "safetyculture-vs-fulcrum-app", title: "SafetyCulture vs Fulcrum", titleZh: "SafetyCulture 与 Fulcrum 对比", leftSlug: "safetyculture", rightSlug: "fulcrum-app", cat: "fleet-maintenance", techs: 10, assets: 30, sites: 3 },
  { slug: "fleetio-vs-lubelogger", title: "Fleetio vs LubeLogger OSS", titleZh: "Fleetio 与 LubeLogger 开源对比", leftSlug: "fleetio", rightSlug: "lubelogger", cat: "fleet-maintenance", techs: 3, assets: 15, sites: 1 },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-1tech-5assets-annual", title: "Solo Contractor · 1 Tech", titleZh: "个体维修技师 · 1 人", cat: "field-service", techs: 1, assets: 5, sites: 1, cycle: "annual", note: "Shows ServiceM8 free tier and entry-level trade apps." },
  { slug: "fsm-3techs-10assets-annual", title: "3 Techs Field Crew", titleZh: "3 人维修队派单预算", cat: "field-service", techs: 3, assets: 10, sites: 1, cycle: "annual", note: "Small residential trade team comparing flat vs per-user plans." },
  { slug: "crew-5techs-25assets-annual", title: "5 Techs · 25 Assets Crew", titleZh: "5 人 · 25 台设备综合预算", cat: "field-service", techs: 5, assets: 25, sites: 2, cycle: "annual", note: "Mid-size crew benchmark across ServiceM8, Tradify, and GorillaDesk." },
  { slug: "fsm-10techs-30assets-annual", title: "10 Techs Field Crew", titleZh: "10 人现场服务队预算", cat: "field-service", techs: 10, assets: 30, sites: 2, cycle: "annual", note: "Crossover where flat-tier plans undercut per-tech seats." },
  { slug: "fsm-20techs-60assets-annual", title: "20 Techs Commercial Crew", titleZh: "20 人商业工程队预算", cat: "field-service", techs: 20, assets: 60, sites: 4, cycle: "annual", note: "Commercial trade fleet comparison before enterprise quotes." },
  { slug: "fsm-10techs-30assets-monthly", title: "10 Techs Field Crew Monthly", titleZh: "10 人现场服务按月付", cat: "field-service", techs: 10, assets: 30, sites: 2, cycle: "monthly", note: "Month-to-month flexibility cost vs annual billing." },

  { slug: "cmms-3techs-20assets-annual", title: "3 Techs Small Plant CMMS", titleZh: "3 技师 · 小厂维护工单预算", cat: "cmms-maintenance", techs: 3, assets: 20, sites: 1, cycle: "annual", note: "Compares MaintainX, Maintainly, Oxmaint, and UpKeep." },
  { slug: "cmms-5techs-50assets-annual", title: "5 Techs Facility CMMS", titleZh: "5 技师 · 物业维护预算", cat: "cmms-maintenance", techs: 5, assets: 50, sites: 2, cycle: "annual", note: "Typical single- or dual-building preventive maintenance budget." },
  { slug: "cmms-10techs-100assets-annual", title: "10 Techs Plant CMMS", titleZh: "10 技师 · 工厂设备维护", cat: "cmms-maintenance", techs: 10, assets: 100, sites: 2, cycle: "annual", note: "Meets SOMAX 10-user minimum and approaches flat-tier break-even." },
  { slug: "cmms-20techs-250assets-annual", title: "20 Techs Multi-Site CMMS", titleZh: "20 技师 · 多厂区维护", cat: "cmms-maintenance", techs: 20, assets: 250, sites: 5, cycle: "annual", note: "Highlights unlimited-user flat plans like eWorkOrders." },
  { slug: "cmms-50techs-500assets-annual", title: "50 Techs Enterprise CMMS", titleZh: "50 技师 · 大型园区维保", cat: "cmms-maintenance", techs: 50, assets: 500, sites: 10, cycle: "annual", note: "High-headcount crossover comparing flat vs per-seat licensing." },

  { slug: "dispatch-3drivers-annual", title: "3 Drivers Route Planning", titleZh: "3 辆配送车路线优化预算", cat: "route-dispatch", techs: 3, assets: 3, sites: 1, cycle: "annual", note: "Compares Bouncie, Detrack, OptimoRoute, and EasyRoutes." },
  { slug: "dispatch-5drivers-annual", title: "5 Drivers Route & GPS", titleZh: "5 辆车调度与定位预算", cat: "route-dispatch", techs: 5, assets: 5, sites: 1, cycle: "annual", note: "Small local courier and service fleet baseline." },
  { slug: "dispatch-10drivers-annual", title: "10 Drivers Delivery Fleet", titleZh: "10 辆车城配车队预算", cat: "route-dispatch", techs: 10, assets: 10, sites: 2, cycle: "annual", note: "Mid-size dispatch stack comparing per-driver vs flat stop tiers." },
  { slug: "dispatch-25drivers-annual", title: "25 Drivers Multi-Depot", titleZh: "25 辆车多网点调度", cat: "route-dispatch", techs: 25, assets: 25, sites: 4, cycle: "annual", note: "High-volume route optimization vs Onfleet flat delivery plans." },

  { slug: "equip-100items-annual", title: "100 Tools & Equipment", titleZh: "100 件工具追踪预算", cat: "equipment-tracking", techs: 3, assets: 100, sites: 1, cycle: "annual", note: "Highlights Sortly free tier vs Shelf and Reftab." },
  { slug: "equip-250items-annual", title: "250 Assets Tool Crib", titleZh: "250 件设备库房预算", cat: "equipment-tracking", techs: 5, assets: 250, sites: 2, cycle: "annual", note: "Reftab 250-asset and GoCodes 200-asset tier comparison." },
  { slug: "equip-500items-annual", title: "500 Assets Multi-Crew", titleZh: "500 件跨班组资产预算", cat: "equipment-tracking", techs: 10, assets: 500, sites: 3, cycle: "annual", note: "Matches EZOfficeInventory 500-item published pricing." },
  { slug: "equip-1000items-annual", title: "1,000 Assets Rental Fleet", titleZh: "1,000 件租赁设备预算", cat: "equipment-tracking", techs: 15, assets: 1000, sites: 4, cycle: "annual", note: "Compares rental ERP plans vs unlimited-user QR tracking." },

  { slug: "fleet-5vehicles-annual", title: "5 Vehicles Small Fleet", titleZh: "5 辆车免费维保临界测算", cat: "fleet-maintenance", techs: 2, assets: 5, sites: 1, cycle: "annual", note: "Simply Fleet stays $0 up to 5 vehicles." },
  { slug: "fleet-15vehicles-annual", title: "15 Vehicles Service Fleet", titleZh: "15 辆服务车维保预算", cat: "fleet-maintenance", techs: 5, assets: 15, sites: 1, cycle: "annual", note: "Compares Fleetio, RTA Fleet, Driveroo, and Simply Fleet." },
  { slug: "fleet-30vehicles-annual", title: "30 Vehicles Regional Fleet", titleZh: "30 辆车区域车队预算", cat: "fleet-maintenance", techs: 8, assets: 30, sites: 2, cycle: "annual", note: "Scales per-vehicle maintenance fees against shop flat tiers." },
  { slug: "fleet-75vehicles-annual", title: "75 Vehicles Multi-Site Fleet", titleZh: "75 辆车多站点车队", cat: "fleet-maintenance", techs: 15, assets: 75, sites: 4, cycle: "annual", note: "Regional fleet maintenance & mobile inspection comparison." },
  { slug: "fleet-150vehicles-annual", title: "150 Vehicles Large Fleet", titleZh: "150 辆大型车队维保", cat: "fleet-maintenance", techs: 25, assets: 150, sites: 6, cycle: "annual", note: "High-asset-count pricing before enterprise volume negotiation." },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "field-service-and-dispatch-pricing-2026",
    title: "Field Service & Dispatch Software Pricing in 2026: Flat Tiers vs Per-Tech Seats",
    titleZh: "2026 现场服务与派单软件定价指南：按技师与整档套餐怎么选",
    desc: "Verified 2026 rate cards across ServiceM8, Tradify, GorillaDesk, Kickserv, Fieldwork, Zoho FSM, ZenMaid, CleanGuru, Swept, Skimmer, LMN, and Route Dispatch tools.",
    descZh: "汇总 ServiceM8、Tradify、GorillaDesk、Kickserv、Zoho FSM、OptimoRoute、Detrack 与 Onfleet 等 2026 公开价目与扩增测算。",
    publishedDate: "2026-12-25",
    cat: "field-service",
  },
  {
    slug: "cmms-and-preventive-maintenance-cost-2026",
    title: "CMMS & Preventive Maintenance Software Costs in 2026",
    titleZh: "2026 设备维护（CMMS）与预防性保养软件费用拆解",
    desc: "Side-by-side annual cost math for MaintainX, UpKeep, Fiix, Coast, Maintainly, MVP One, Oxmaint, Cryotos, SOMAX, Zoidii, eWorkOrders, and FlowPath.",
    descZh: "对比 MaintainX、UpKeep、Fiix、Coast、Maintainly、Oxmaint、SOMAX、Zoidii 与 eWorkOrders 的技师席位与不限用户价差。",
    publishedDate: "2026-12-25",
    cat: "cmms-maintenance",
  },
  {
    slug: "equipment-tracking-and-fleet-maintenance-tco-2026",
    title: "Equipment Tracking, Tool Cribs & Fleet Maintenance TCO in 2026",
    titleZh: "2026 工具设备追踪与车队维保软件总成本测算",
    desc: "Worked budgets for Sortly, Reftab, Booqable, EZOfficeInventory, EZRentOut, BlueFolder, GoCodes, Shelf, Fleetio, RTA Fleet, Simply Fleet, Shopmonkey, Tekmetric, and SafetyCulture.",
    descZh: "拆解 Sortly、Reftab、Booqable、EZOfficeInventory、GoCodes、Fleetio、RTA Fleet、Simply Fleet 与 Shopmonkey 的资产与车辆计费差异。",
    publishedDate: "2026-12-25",
    cat: "fleet-maintenance",
  },
  {
    slug: "open-source-cmms-dispatch-and-fleet-guide-2026",
    title: "Open-Source CMMS, Dispatch, Equipment & Fleet Maintenance Guide (2026)",
    titleZh: "2026 活跃开源设备维护、派单调度与车队管理软件指南",
    desc: "All 21 verified active GitHub repositories with exact raw licenses, star counts, push dates, and realistic self-hosting cost caveats.",
    descZh: "收录全部 21 个近期活跃 GitHub 开源仓库，列明原始许可协议、星标数、最近更新日期及自托管硬件与维护成本。",
    publishedDate: "2026-12-25",
    cat: "cmms-maintenance",
  },
];
