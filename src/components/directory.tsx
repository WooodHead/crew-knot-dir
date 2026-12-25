import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  categoryCounts,
  commercialItems,
  computeMedianMonthly,
  DEFAULT_INPUTS,
  estimateMonthlyCost,
  items,
  ossItems,
  safeExternalHref,
  type CatalogItem,
  type CategorySlug,
  type CrewInputs,
  type PricingModel,
} from "../lib/catalog";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { interpolate } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { formatCurrency, formatUnitLabel } from "../lib/labels";
import { trackEvent } from "../lib/telemetry";

interface DiscoveryItem {
  slug: string;
  name: string;
  website: string;
  githubUrl: string;
  description: string;
  topic: string;
  stars: number;
  license: string;
  sourceUpdatedAt: string;
}

const PRESET_KEY = "ck_crew_inputs_v1";

export function DirectoryPage({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [inputs, setInputs] = useState<CrewInputs>(DEFAULT_INPUTS);
  const [activeCat, setActiveCat] = useState<CategorySlug | "all">("all");
  const [modelFilter, setModelFilter] = useState<PricingModel | "all">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "low" | "high" | "stars" | "name">("featured");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [visible, setVisible] = useState(24);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [presetSaved, setPresetSaved] = useState(false);
  const [discovery, setDiscovery] = useState<DiscoveryItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PRESET_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<CrewInputs>;
        setInputs({
          techs: Number(p.techs) > 0 ? Math.min(2000, Math.round(Number(p.techs))) : DEFAULT_INPUTS.techs,
          assets: Number(p.assets) > 0 ? Math.min(50000, Math.round(Number(p.assets))) : DEFAULT_INPUTS.assets,
          sites: Number(p.sites) > 0 ? Math.min(500, Math.round(Number(p.sites))) : DEFAULT_INPUTS.sites,
          cycle: p.cycle === "monthly" ? "monthly" : "annual",
        });
      }
    } catch {
      // ignore storage errors
    }
    trackEvent("directory_visit", { locale });
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { items?: DiscoveryItem[] } | null;
        if (d?.items) setDiscovery(d.items);
      })
      .catch(() => {});
  }, [locale]);

  const counts = useMemo(() => categoryCounts(), []);
  const catLabels: Record<CategorySlug, string> = {
    "field-service": m.catFsm,
    "cmms-maintenance": m.catCmms,
    "route-dispatch": m.catDispatch,
    "equipment-tracking": m.catEquip,
    "fleet-maintenance": m.catFleet,
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = items.filter((it) => {
      if (activeCat !== "all" && it.cat !== activeCat) return false;
      if (modelFilter !== "all" && it.model !== modelFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.license || ""} ${it.rate?.planName || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const out = [...list];
    out.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "stars") return (b.stars || 0) - (a.stars || 0);
      if (sortBy === "low") {
        return (estimateMonthlyCost(a, inputs) ?? Number.POSITIVE_INFINITY) - (estimateMonthlyCost(b, inputs) ?? Number.POSITIVE_INFINITY);
      }
      if (sortBy === "high") {
        return (estimateMonthlyCost(b, inputs) ?? -1) - (estimateMonthlyCost(a, inputs) ?? -1);
      }
      const ra = a.model !== "oss" && a.rate ? 0 : a.model === "oss" ? 1 : 2;
      const rb = b.model !== "oss" && b.rate ? 0 : b.model === "oss" ? 1 : 2;
      if (ra !== rb) return ra - rb;
      if (ra === 1) return (b.stars || 0) - (a.stars || 0);
      return a.name.localeCompare(b.name);
    });
    return out;
  }, [activeCat, modelFilter, search, sortBy, inputs]);

  const stats = useMemo(() => computeMedianMonthly(filtered.length ? filtered : items, inputs), [filtered, inputs]);

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 4) return prev;
      trackEvent("compare_added", { slug });
      return [...prev, slug];
    });
  }

  function savePreset() {
    try {
      localStorage.setItem(PRESET_KEY, JSON.stringify(inputs));
      setPresetSaved(true);
      trackEvent("budget_saved", { techs: inputs.techs, assets: inputs.assets });
      setTimeout(() => setPresetSaved(false), 1800);
    } catch {
      // ignore
    }
  }

  function openCompare() {
    if (!compareSlugs.length) return;
    trackEvent("compare_opened", { count: compareSlugs.length });
    const qs = `?tools=${encodeURIComponent(compareSlugs.join(","))}&techs=${inputs.techs}&assets=${inputs.assets}&sites=${inputs.sites}&cycle=${inputs.cycle}`;
    window.location.href = `${localizePath("/compare", locale)}${qs}`;
  }

  const shown = filtered.slice(0, visible);
  const summaryLine =
    locale === "zh"
      ? `${items.length} 款软件 · ${commercialItems.length} 份美元价目 · ${ossItems.length} 个活跃开源 · ${m.heroDisclaimer}`
      : locale === "zh-tw"
        ? `${items.length} 款軟體 · ${commercialItems.length} 份美元價目 · ${ossItems.length} 個活躍開源 · ${m.heroDisclaimer}`
        : `${items.length} tools · ${commercialItems.length} USD rate cards · ${ossItems.length} active OSS · ${m.heroDisclaimer}`;

  return (
    <>
      <section className="ck-hero-band">
        <div className="ck-hero-inner">
          <div>
            <span className="ck-eyebrow">{m.heroEyebrow}</span>
            <h1>
              {m.heroTitle} <span className="ck-hero-accent">{m.heroTitleAccent}</span>
            </h1>
            <p className="ck-hero-sub">{m.heroSubtitle}</p>
            <ul className="ck-hero-points">
              <li>{m.heroPoint1}</li>
              <li>{m.heroPoint2}</li>
              <li>{m.heroPoint3}</li>
            </ul>
            <p className="ck-hero-note">{summaryLine}</p>
          </div>

          <aside className="ck-ticket" aria-label={m.ticketTitle}>
            <div className="ck-ticket-head">
              <h2>{m.ticketTitle}</h2>
              <div className="ck-seg" role="group" aria-label={m.fleetCycle}>
                <button type="button" aria-pressed={inputs.cycle === "annual"} onClick={() => setInputs((p) => ({ ...p, cycle: "annual" }))}>{m.cycleAnnual}</button>
                <button type="button" aria-pressed={inputs.cycle === "monthly"} onClick={() => setInputs((p) => ({ ...p, cycle: "monthly" }))}>{m.cycleMonthly}</button>
              </div>
            </div>
            <div className="ck-ticket-grid">
              <div className="ck-field">
                <label htmlFor="ck-techs">{m.fleetTechs}</label>
                <input id="ck-techs" className="ck-input ck-input-num" type="number" min={1} max={2000} value={inputs.techs} onChange={(e) => setInputs((p) => ({ ...p, techs: Math.max(1, Math.min(2000, Number(e.target.value) || 1)) }))} />
              </div>
              <div className="ck-field">
                <label htmlFor="ck-assets">{m.fleetAssets}</label>
                <input id="ck-assets" className="ck-input ck-input-num" type="number" min={1} max={50000} value={inputs.assets} onChange={(e) => setInputs((p) => ({ ...p, assets: Math.max(1, Math.min(50000, Number(e.target.value) || 1)) }))} />
              </div>
              <div className="ck-field">
                <label htmlFor="ck-sites">{m.fleetSites}</label>
                <input id="ck-sites" className="ck-input ck-input-num" type="number" min={1} max={500} value={inputs.sites} onChange={(e) => setInputs((p) => ({ ...p, sites: Math.max(1, Math.min(500, Number(e.target.value) || 1)) }))} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="ck-btn ck-btn-cta" style={{ flex: 1 }} onClick={savePreset}>
                {presetSaved ? m.presetSaved : m.savePreset}
              </button>
              <a className="ck-btn" href={localizePath("/export", locale)}>{m.navExport}</a>
            </div>
            <div className="ck-ticket-kpis">
              <div className="ck-kpi-box">
                <div className="ck-kpi-label">{m.metricMedian}</div>
                <div className="ck-kpi-val">{stats.median ? formatCurrency(stats.median) : "—"}</div>
                <div className="ck-kpi-sub">{m.metricPriced}: {commercialItems.length}</div>
              </div>
              <div className="ck-kpi-box">
                <div className="ck-kpi-label">{m.metricLowest}</div>
                <div className="ck-kpi-val">{stats.lowest ? formatCurrency(stats.lowest.cost) : "—"}</div>
                <div className="ck-kpi-sub">{stats.lowest?.name || "—"}</div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <main className="ck-main">
        <div className="ck-cat-bar" role="group" aria-label={m.catAll}>
          <button type="button" className="ck-cat-tab" aria-pressed={activeCat === "all"} onClick={() => { setActiveCat("all"); setVisible(24); }}>
            <span>{m.catAll}</span>
            <span className="ck-cat-count">{items.length}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.slug} type="button" className="ck-cat-tab" aria-pressed={activeCat === c.slug} onClick={() => { setActiveCat(c.slug); setVisible(24); }}>
              <span>{catLabels[c.slug]}</span>
              <span className="ck-cat-count">{counts[c.slug]}</span>
            </button>
          ))}
        </div>

        <div className="ck-toolbar">
          <div className="ck-toolbar-left">
            <input
              type="search"
              className="ck-input ck-search"
              placeholder={m.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisible(24);
                if (e.target.value.length === 3) trackEvent("search_used", { q: e.target.value });
              }}
            />
            <select className="ck-select" style={{ width: "auto", minWidth: 150 }} aria-label={m.filterAllModels} value={modelFilter} onChange={(e) => { setModelFilter(e.target.value as PricingModel | "all"); setVisible(24); }}>
              <option value="all">{m.filterAllModels}</option>
              <option value="commercial">{m.filterCommercial}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
            <select className="ck-select" style={{ width: "auto", minWidth: 160 }} aria-label="Sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
              <option value="featured">{m.sortRecommended}</option>
              <option value="low">{m.sortLowest}</option>
              <option value="high">{m.sortHighest}</option>
              <option value="stars">{m.sortStars}</option>
              <option value="name">{m.sortName}</option>
            </select>
          </div>
          <div className="ck-toolbar-right">
            <span className="ck-count">{interpolate(m.showingCount, { count: filtered.length })}</span>
            <div className="ck-seg" role="group" aria-label="View mode">
              <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>{m.viewCards}</button>
              <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>{m.viewTable}</button>
            </div>
          </div>
        </div>

        {!shown.length ? (
          <div className="ck-empty">
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>{m.emptyTitle}</h2>
            <p style={{ color: "var(--ck-ink-muted)", marginBottom: 18 }}>{m.emptyBody}</p>
            <button type="button" className="ck-btn ck-btn-primary" onClick={() => { setSearch(""); setActiveCat("all"); setModelFilter("all"); }}>
              {m.clearSearch}
            </button>
          </div>
        ) : view === "cards" ? (
          <div className="ck-grid">
            {shown.map((it) => (
              <ToolCard key={it.slug} item={it} inputs={inputs} catLabel={catLabels[it.cat]} locale={locale} m={m} compared={compareSlugs.includes(it.slug)} onCompare={() => toggleCompare(it.slug)} />
            ))}
          </div>
        ) : (
          <div className="ck-table-wrap">
            <table className="ck-table">
              <thead>
                <tr>
                  <th>{m.tableTool}</th>
                  <th>{m.tableCategory}</th>
                  <th>{m.tableModel}</th>
                  <th>{m.tableUnit}</th>
                  <th>{m.tableEstMonthly}</th>
                  <th>{m.tableEstAnnual}</th>
                  <th>{m.tableDetails}</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((it) => {
                  const mo = estimateMonthlyCost(it, inputs);
                  return (
                    <tr key={it.slug}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <img className="ck-logo" src={`/media/logos/${it.slug}.png`} alt="" loading="eager" decoding="async" />
                          <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ fontWeight: 700, color: "var(--ck-slate)" }}>{it.name}</a>
                        </div>
                      </td>
                      <td>{catLabels[it.cat]}</td>
                      <td>{it.model === "oss" ? m.badgeOss : it.model === "freemium" ? m.badgeFreemium : it.model === "commercial" ? m.badgeCommercial : m.badgeQuote}</td>
                      <td className="ck-mono">{it.rate ? formatUnitLabel(it.rate.unit, m) : "—"}</td>
                      <td className="ck-mono" style={{ fontWeight: 700 }}>{mo === null ? m.quoteOnly : formatCurrency(mo)}</td>
                      <td className="ck-mono">{mo === null ? "—" : formatCurrency(mo * 12)}</td>
                      <td>
                        <button type="button" className="ck-btn ck-btn-sm" aria-pressed={compareSlugs.includes(it.slug)} onClick={() => toggleCompare(it.slug)}>
                          {compareSlugs.includes(it.slug) ? m.btnCompared : m.btnCompare}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {visible < filtered.length && (
          <div className="ck-load-more">
            <button type="button" className="ck-btn ck-btn-primary" onClick={() => setVisible((v) => v + 24)}>
              {m.loadMore} ({filtered.length - visible})
            </button>
          </div>
        )}

        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <h2>{m.discoveryTitle}</h2>
              <p className="ck-section-sub">{m.discoverySubtitle}</p>
            </div>
            <a className="ck-btn ck-btn-sm" href={localizePath("/export", locale)}>{m.navExport}</a>
          </div>
          {discovery.length === 0 ? (
            <div className="ck-panel" style={{ color: "var(--ck-ink-muted)", fontSize: 14 }}>{m.discoveryEmpty}</div>
          ) : (
            <div className="ck-discovery-grid">
              {discovery.slice(0, 6).map((d) => (
                <div key={d.slug} className="ck-discovery-item">
                  <h3><a href={safeExternalHref(d.githubUrl || d.website)} target="_blank" rel="noopener noreferrer">{d.name}</a></h3>
                  <p>{d.description}</p>
                  <div className="ck-badges">
                    <span className="ck-tag ck-tag-oss">{d.license || "OSS"}</span>
                    <span className="ck-tag">★ {Number(d.stars || 0).toLocaleString("en-US")}</span>
                    <span className="ck-tag">{d.sourceUpdatedAt}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {compareSlugs.length > 0 && (
          <div className="ck-compare-bar" role="region" aria-label={m.compareBarOpen}>
            <span>{interpolate(m.compareBarLabel, { count: compareSlugs.length })}</span>
            <button type="button" className="ck-btn ck-btn-sm ck-btn-cta" onClick={openCompare}>{m.compareBarOpen}</button>
            <button type="button" className="ck-btn ck-btn-sm" onClick={() => setCompareSlugs([])}>{m.compareBarClear}</button>
          </div>
        )}
      </main>
    </>
  );
}

function ToolCard({
  item,
  inputs,
  catLabel,
  locale,
  m,
  compared,
  onCompare,
}: {
  item: CatalogItem;
  inputs: CrewInputs;
  catLabel: string;
  locale: string;
  m: Messages;
  compared: boolean;
  onCompare: () => void;
}) {
  const est = estimateMonthlyCost(item, inputs);
  const detailHref = localizePath(`/tools/${item.slug}`, locale);
  return (
    <article className="ck-card">
      <a className="ck-thumb" href={detailHref} aria-label={item.name}>
        <img src={`/media/previews/${item.slug}.jpg`} alt={item.name} loading="eager" decoding="async" />
      </a>
      <div className="ck-card-body">
        <div className="ck-card-head">
          <div className="ck-card-id">
            <img className="ck-logo" src={`/media/logos/${item.slug}.png`} alt="" loading="eager" decoding="async" />
            <h2 className="ck-card-title"><a href={detailHref}>{item.name}</a></h2>
          </div>
          <span className={`ck-tag ${item.model === "oss" ? "ck-tag-oss" : item.model === "commercial" ? "ck-tag-cta" : ""}`}>
            {item.model === "oss" ? m.badgeOss : item.model === "freemium" ? m.badgeFreemium : item.model === "commercial" ? m.badgeCommercial : m.badgeQuote}
          </span>
        </div>
        <p className="ck-card-desc">{item.desc}</p>
        <div className="ck-price-row">
          <span className="ck-price-val">{est === null ? m.quoteOnly : formatCurrency(est)}</span>
          <span className="ck-price-unit">
            {est === null ? catLabel : item.model === "oss" ? m.unitOpenSource : `${m.perMonthEst} · ${formatUnitLabel(item.rate!.unit, m)}`}
          </span>
        </div>
        <div className="ck-card-foot">
          <div className="ck-badges">
            <span className="ck-tag">{catLabel}</span>
            {item.model === "oss" && item.stars ? <span className="ck-tag">★ {item.stars.toLocaleString("en-US")}</span> : null}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button type="button" className="ck-btn ck-btn-sm" aria-pressed={compared} onClick={onCompare}>
              {compared ? m.btnCompared : m.btnCompare}
            </button>
            <a className="ck-btn ck-btn-sm ck-btn-primary" href={detailHref} onClick={() => trackEvent("tool_opened", { slug: item.slug })}>
              {m.btnDetails}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
