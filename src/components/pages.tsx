import { useEffect, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  bySlug,
  CATEGORIES,
  commercialItems,
  estimateMonthlyCost,
  items,
  safeExternalHref,
  type CatalogItem,
  type CrewInputs,
} from "../lib/catalog";
import { loadGuideDoc, type GuideDoc } from "../lib/guides";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { formatCrewScale, formatCurrency, formatUnitLabel } from "../lib/labels";
import { trackEvent } from "../lib/telemetry";

interface CompareSearch {
  tools?: string;
  techs?: string;
  assets?: string;
  sites?: string;
  cycle?: string;
}

function catTitle(cat: string, isZh: boolean): string {
  const f = CATEGORIES.find((c) => c.slug === cat);
  return f ? (isZh ? f.zh : f.en) : cat;
}

export function ToolDetailPage({ locale, m, slug }: { locale: SiteLocale; m: Messages; slug: string }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const item = bySlug.get(slug);
  const [inputs, setInputs] = useState<CrewInputs>({ techs: 5, assets: 25, sites: 2, cycle: "annual" });

  useEffect(() => {
    if (item) trackEvent("tool_opened", { slug: item.slug });
  }, [item]);

  if (!item) {
    return (
      <main className="ck-main" style={{ paddingTop: 64 }}>
        <div className="ck-panel">
          <h1>{m.notFoundTitle}</h1>
          <p style={{ color: "var(--ck-ink-muted)", margin: "12px 0 20px" }}>{m.notFoundBody}</p>
          <a className="ck-btn ck-btn-primary" href={localizePath("/", locale)}>{m.notFoundBack}</a>
        </div>
      </main>
    );
  }

  const est = estimateMonthlyCost(item, inputs);
  const peers = items.filter((x) => x.cat === item.cat && x.slug !== item.slug).slice(0, 4);

  return (
    <main className="ck-main" style={{ paddingTop: 28 }}>
      <nav className="ck-breadcrumb" aria-label="Breadcrumb">
        <a href={localizePath("/", locale)}>{m.navCatalog}</a>
        <span>/</span>
        <span>{catTitle(item.cat, isZh)}</span>
        <span>/</span>
        <span>{item.name}</span>
      </nav>

      <div className="ck-panel">
        <div className="ck-detail-hero">
          <img className="ck-detail-preview" src={`/media/previews/${item.slug}.jpg`} alt={item.name} loading="eager" decoding="async" />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <img className="ck-logo" style={{ width: 32, height: 32 }} src={`/media/logos/${item.slug}.png`} alt="" loading="eager" decoding="async" />
              <h1 style={{ fontSize: 32 }}>{item.name}</h1>
            </div>
            <p style={{ fontSize: 16, color: "var(--ck-ink-muted)", margin: "0 0 14px" }}>{item.desc}</p>
            <div className="ck-badges" style={{ marginBottom: 18 }}>
              <span className={`ck-tag ${item.model === "oss" ? "ck-tag-oss" : item.model === "commercial" ? "ck-tag-cta" : ""}`}>
                {item.model === "oss" ? m.badgeOss : item.model === "freemium" ? m.badgeFreemium : item.model === "commercial" ? m.badgeCommercial : m.badgeQuote}
              </span>
              <span className="ck-tag">{catTitle(item.cat, isZh)}</span>
              {item.license && <span className="ck-tag">{m.licenseLabel}: {item.license}</span>}
              {item.stars ? <span className="ck-tag">★ {item.stars.toLocaleString("en-US")}</span> : null}
              {item.pushedAt && <span className="ck-tag">{m.pushedLabel}: {item.pushedAt}</span>}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a className="ck-btn ck-btn-primary" href={safeExternalHref(item.url)} target="_blank" rel="noopener noreferrer">{m.btnOfficialSite}</a>
              <a className="ck-btn" href={safeExternalHref(item.pricingUrl)} target="_blank" rel="noopener noreferrer">
                {item.model === "oss" ? m.btnRepo : m.btnPricing}
              </a>
              <a className="ck-btn" href={localizePath("/export", locale)}>{m.navExport}</a>
            </div>
          </div>
        </div>
      </div>

      <section className="ck-section">
        <div className="ck-panel">
          <h2 style={{ fontSize: 20, marginBottom: 14 }}>{item.rate ? item.rate.planName : m.quoteOnly}</h2>
          <div className="ck-cols-3" style={{ marginBottom: 18 }}>
            <div className="ck-field">
              <label>{m.fleetTechs}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={2000} value={inputs.techs} onChange={(e) => setInputs((p) => ({ ...p, techs: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
            <div className="ck-field">
              <label>{m.fleetAssets}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={50000} value={inputs.assets} onChange={(e) => setInputs((p) => ({ ...p, assets: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
            <div className="ck-field">
              <label>{m.fleetSites}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={500} value={inputs.sites} onChange={(e) => setInputs((p) => ({ ...p, sites: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "baseline", marginBottom: 14 }}>
            <div>
              <div className="ck-kpi-label">{m.tableEstMonthly}</div>
              <div className="ck-mono" style={{ fontSize: 30, fontWeight: 700 }}>{est === null ? m.quoteOnly : formatCurrency(est)}</div>
            </div>
            {est !== null && (
              <div>
                <div className="ck-kpi-label">{m.tableEstAnnual}</div>
                <div className="ck-mono" style={{ fontSize: 24, fontWeight: 600, color: "var(--ck-cta)" }}>{formatCurrency(est * 12)}</div>
              </div>
            )}
            {item.rate && (
              <div>
                <div className="ck-kpi-label">{m.tableUnit}</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{formatUnitLabel(item.rate.unit, m)}</div>
              </div>
            )}
          </div>
          {item.rate?.note && <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--ck-ink-muted)" }}>{item.rate.note}</p>}
          <p className="ck-callout" style={{ margin: 0 }}>{m.heroDisclaimer}</p>
        </div>
      </section>

      {peers.length > 0 && (
        <section className="ck-section">
          <h2 style={{ marginBottom: 14 }}>{catTitle(item.cat, isZh)}</h2>
          <div className="ck-cols-2">
            {peers.map((p) => (
              <a key={p.slug} className="ck-link-card" href={localizePath(`/tools/${p.slug}`, locale)}>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export function ComparePage({
  locale,
  m,
  pairSlug,
  searchParams = {},
}: {
  locale: SiteLocale;
  m: Messages;
  pairSlug?: string;
  searchParams?: CompareSearch;
}) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const pair = pairSlug ? COMPARE_PAIRS.find((p) => p.slug === pairSlug) : undefined;
  const querySlugs = (searchParams.tools || "").split(",").map((s) => s.trim()).filter((s) => bySlug.has(s));

  const selectedItems: CatalogItem[] = pair
    ? ([bySlug.get(pair.leftSlug), bySlug.get(pair.rightSlug)].filter(Boolean) as CatalogItem[])
    : querySlugs.map((s) => bySlug.get(s)!).filter(Boolean);

  const [inputs, setInputs] = useState<CrewInputs>({
    techs: pair?.techs || Math.max(1, Number(searchParams.techs) || 5),
    assets: pair?.assets || Math.max(1, Number(searchParams.assets) || 25),
    sites: pair?.sites || Math.max(1, Number(searchParams.sites) || 2),
    cycle: searchParams.cycle === "monthly" ? "monthly" : "annual",
  });

  if (pairSlug && !pair) {
    return (
      <main className="ck-main" style={{ paddingTop: 64 }}>
        <div className="ck-panel">
          <h1>{m.notFoundTitle}</h1>
          <a className="ck-btn ck-btn-primary" href={localizePath("/compare", locale)}>{m.navCompare}</a>
        </div>
      </main>
    );
  }

  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{pair ? (isZh ? pair.titleZh : pair.title) : m.comparePageTitle}</h1>
        <p>{m.comparePageDesc}</p>
      </div>

      {selectedItems.length > 0 && (
        <section className="ck-panel" style={{ marginBottom: 28 }}>
          <div className="ck-cols-3" style={{ marginBottom: 18 }}>
            <div className="ck-field">
              <label>{m.fleetTechs}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={2000} value={inputs.techs} onChange={(e) => setInputs((p) => ({ ...p, techs: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
            <div className="ck-field">
              <label>{m.fleetAssets}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={50000} value={inputs.assets} onChange={(e) => setInputs((p) => ({ ...p, assets: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
            <div className="ck-field">
              <label>{m.fleetSites}</label>
              <input className="ck-input ck-input-num" type="number" min={1} max={500} value={inputs.sites} onChange={(e) => setInputs((p) => ({ ...p, sites: Math.max(1, Number(e.target.value) || 1) }))} />
            </div>
          </div>

          <div className="ck-table-wrap">
            <table className="ck-table">
              <thead>
                <tr>
                  <th>{m.tableTool}</th>
                  <th>{m.tableModel}</th>
                  <th>{m.tableUnit}</th>
                  <th>{m.tableEstMonthly}</th>
                  <th>{m.tableEstAnnual}</th>
                  <th>Plan / License</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((it) => {
                  const est = estimateMonthlyCost(it, inputs);
                  return (
                    <tr key={it.slug}>
                      <td><a href={localizePath(`/tools/${it.slug}`, locale)} style={{ fontWeight: 700, color: "var(--ck-slate)" }}>{it.name}</a></td>
                      <td>{it.model}</td>
                      <td className="ck-mono">{it.rate ? formatUnitLabel(it.rate.unit, m) : "—"}</td>
                      <td className="ck-mono" style={{ fontWeight: 700 }}>{est === null ? m.quoteOnly : formatCurrency(est)}</td>
                      <td className="ck-mono">{est === null ? "—" : formatCurrency(est * 12)}</td>
                      <td style={{ fontSize: 12.5, color: "var(--ck-ink-muted)" }}>{it.rate?.note || it.desc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="ck-callout" style={{ marginBottom: 0 }}>{m.disclaimerShort}</p>
        </section>
      )}

      <div className="ck-cols-3">
        {COMPARE_PAIRS.map((p) => (
          <a key={p.slug} className="ck-link-card" href={localizePath(`/compare/${p.slug}`, locale)}>
            <h3>{isZh ? p.titleZh : p.title}</h3>
            <p>{formatCrewScale(p.techs, p.assets, p.sites, locale)}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

export function BudgetPage({ locale, m, scenarioSlug }: { locale: SiteLocale; m: Messages; scenarioSlug?: string }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const sc = scenarioSlug ? BUDGET_SCENARIOS.find((x) => x.slug === scenarioSlug) : undefined;
  if (scenarioSlug && !sc) {
    return (
      <main className="ck-main" style={{ paddingTop: 64 }}>
        <div className="ck-panel">
          <h1>{m.notFoundTitle}</h1>
          <a className="ck-btn ck-btn-primary" href={localizePath("/budget", locale)}>{m.navBudget}</a>
        </div>
      </main>
    );
  }

  const rows = sc
    ? commercialItems
        .filter((it) => it.cat === sc.cat)
        .map((it) => ({ item: it, cost: estimateMonthlyCost(it, { techs: sc.techs, assets: sc.assets, sites: sc.sites, cycle: sc.cycle }) ?? 0 }))
        .sort((a, b) => a.cost - b.cost)
    : [];

  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{sc ? (isZh ? sc.titleZh : sc.title) : m.budgetPageTitle}</h1>
        <p>{sc ? `${formatCrewScale(sc.techs, sc.assets, sc.sites, locale)} · ${sc.note}` : m.budgetPageDesc}</p>
      </div>

      {sc && (
        <section className="ck-panel" style={{ marginBottom: 28 }}>
          <div className="ck-table-wrap">
            <table className="ck-table">
              <thead>
                <tr>
                  <th>{m.tableTool}</th>
                  <th>{m.tableUnit}</th>
                  <th>{m.tableEstMonthly}</th>
                  <th>{m.tableEstAnnual}</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ item, cost }) => (
                  <tr key={item.slug}>
                    <td><a href={localizePath(`/tools/${item.slug}`, locale)} style={{ fontWeight: 700, color: "var(--ck-slate)" }}>{item.name}</a></td>
                    <td className="ck-mono">{item.rate ? formatUnitLabel(item.rate.unit, m) : "—"}</td>
                    <td className="ck-mono" style={{ fontWeight: 700 }}>{formatCurrency(cost)}</td>
                    <td className="ck-mono">{formatCurrency(cost * 12)}</td>
                    <td style={{ fontSize: 12.5, color: "var(--ck-ink-muted)" }}>{item.rate?.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ck-callout" style={{ marginBottom: 0 }}>{m.heroDisclaimer}</p>
        </section>
      )}

      <div className="ck-cols-3">
        {BUDGET_SCENARIOS.map((s) => (
          <a key={s.slug} className="ck-link-card" href={localizePath(`/budget/${s.slug}`, locale)}>
            <h3>{isZh ? s.titleZh : s.title}</h3>
            <p>{formatCrewScale(s.techs, s.assets, s.sites, locale)}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

export function GuidesPage({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{m.guidesPageTitle}</h1>
        <p>{m.guidesPageDesc}</p>
      </div>
      <p className="ck-callout">{m.guideBilingualNote}</p>
      <div className="ck-cols-2">
        {GUIDES.map((g) => (
          <a key={g.slug} className="ck-link-card" href={localizePath(`/guides/${g.slug}`, isZh ? "zh" : "en")}>
            <div className="ck-badges" style={{ marginBottom: 8 }}>
              <span className="ck-tag ck-tag-cta">{catTitle(g.cat, isZh)}</span>
              <span className="ck-tag">{g.publishedDate}</span>
            </div>
            <h3>{isZh ? g.titleZh : g.title}</h3>
            <p>{isZh ? g.descZh : g.desc}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

export function GuideDetailPage({
  locale,
  m,
  slug,
  initialDoc = null,
}: {
  locale: SiteLocale;
  m: Messages;
  slug: string;
  initialDoc?: GuideDoc | null;
}) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const meta = GUIDES.find((g) => g.slug === slug);
  const [doc, setDoc] = useState<GuideDoc | null>(initialDoc);

  useEffect(() => { setDoc(initialDoc); }, [initialDoc]);
  useEffect(() => {
    if (!meta || initialDoc) return;
    loadGuideDoc(slug, locale).then(setDoc).catch(() => setDoc(null));
  }, [slug, locale, meta, initialDoc]);

  if (!meta) {
    return (
      <main className="ck-main" style={{ paddingTop: 64 }}>
        <div className="ck-panel">
          <h1>{m.notFoundTitle}</h1>
          <a className="ck-btn ck-btn-primary" href={localizePath("/guides", locale)}>{m.navGuides}</a>
        </div>
      </main>
    );
  }

  return (
    <main className="ck-main" style={{ paddingTop: 28 }}>
      <nav className="ck-breadcrumb">
        <a href={localizePath("/guides", isZh ? "zh" : "en")}>{m.navGuides}</a>
        <span>/</span>
        <span>{meta.publishedDate}</span>
      </nav>
      <article className="ck-panel ck-prose">
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>{doc?.title || (isZh ? meta.titleZh : meta.title)}</h1>
        <p style={{ color: "var(--ck-ink-muted)" }}>{doc?.subtitle || (isZh ? meta.descZh : meta.desc)}</p>
        <p className="ck-callout">{doc?.disclaimer || m.heroDisclaimer}</p>
        {doc?.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, pi) => <p key={pi}>{p}</p>)}
            {sec.bullets && <ul>{sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul>}
            {sec.table && (
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead><tr>{sec.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {doc?.faqs && doc.faqs.length > 0 && (
          <section>
            <h2>FAQ</h2>
            {doc.faqs.map((f, i) => <div key={i} style={{ marginBottom: 14 }}><h3 style={{ marginTop: 14 }}>{f.q}</h3><p>{f.a}</p></div>)}
          </section>
        )}
        {doc?.sources && doc.sources.length > 0 && (
          <section>
            <h2>{isZh ? "参考官方链接" : "Official Sources"}</h2>
            <ul>{doc.sources.map((s, i) => <li key={i}><a href={safeExternalHref(s.url)} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </section>
        )}
      </article>
    </main>
  );
}
