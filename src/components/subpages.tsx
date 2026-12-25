import { useState } from "react";
import { DEFAULT_INPUTS, type CategorySlug, type CrewInputs, type PricingModel } from "../lib/catalog";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";

const PRODUCT_ID = "crew-knot-dir";
const PROD_ORIGIN = "https://crewknot.windseed.app";
const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function PricingPage({ m }: { locale: SiteLocale; m: Messages }) {
  const { account, startGoogleSignIn, startCheckout, signOut } = useAccount();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  async function buy(plan: "pro" | "featured") {
    setErr("");
    setBusy(plan);
    trackEvent("checkout_started", { plan });
    const res = await startCheckout(plan);
    setBusy(null);
    if (!res.ok) setErr(res.error || "Unable to open checkout.");
  }

  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{m.pricingTitle}</h1>
        <p>{m.pricingDesc}</p>
      </div>

      <div className="ck-cols-3">
        <div className="ck-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ fontSize: 20 }}>{m.planFreeTitle}</h2>
          <div className="ck-mono" style={{ fontSize: 32, fontWeight: 700 }}>{m.planFreePrice}</div>
          <p style={{ color: "var(--ck-ink-muted)", margin: 0, flex: 1 }}>{m.planFreeDesc}</p>
          <a className="ck-btn" href="/api/export/workbook?mode=sample" onClick={() => trackEvent("sample_download")}>{m.btnDownloadSample}</a>
        </div>

        <div className="ck-panel" style={{ display: "flex", flexDirection: "column", gap: 14, borderColor: "var(--ck-cta)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: 20 }}>{m.planProTitle}</h2>
            {account.active && <span className="ck-tag ck-tag-oss">{m.ownedBadge}</span>}
          </div>
          <div className="ck-mono" style={{ fontSize: 32, fontWeight: 700 }}>{m.planProPrice}</div>
          <p style={{ color: "var(--ck-ink-muted)", margin: 0, flex: 1 }}>{m.planProDesc}</p>
          {account.active ? (
            <a className="ck-btn ck-btn-cta" href="/api/export/workbook?mode=pro" onClick={() => trackEvent("export_download")}>{m.navExport} (.xlsx)</a>
          ) : (
            <button type="button" className="ck-btn ck-btn-cta" disabled={busy !== null} onClick={() => buy("pro")}>{m.btnBuyPro}</button>
          )}
        </div>

        <div className="ck-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ fontSize: 20 }}>{m.planFeaturedTitle}</h2>
          <div className="ck-mono" style={{ fontSize: 32, fontWeight: 700 }}>{m.planFeaturedPrice}</div>
          <p style={{ color: "var(--ck-ink-muted)", margin: 0, flex: 1 }}>{m.planFeaturedDesc}</p>
          <button type="button" className="ck-btn ck-btn-primary" disabled={busy !== null} onClick={() => buy("featured")}>{m.btnBuyFeatured}</button>
        </div>
      </div>

      {err && <p className="ck-callout" style={{ background: "#fbe9e7", color: "#9c2b1e" }}>{err}</p>}

      <section className="ck-section">
        <div className="ck-panel" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>{account.loggedIn ? account.email || m.accountTitle : m.accountTitle}</h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ck-ink-muted)" }}>
              {account.loggedIn ? (account.active ? m.accountActivePro : m.accountPlanFree) : m.accountSignedOut}
            </p>
          </div>
          {account.loggedIn ? (
            <button type="button" className="ck-btn" onClick={() => signOut()}>{m.btnSignOut}</button>
          ) : (
            <button type="button" className="ck-btn ck-btn-primary" onClick={() => startGoogleSignIn(window.location.href)}>{m.btnStartGoogle}</button>
          )}
        </div>
      </section>
      <p className="ck-callout">{m.heroDisclaimer}</p>
    </main>
  );
}

export function ExportPage({ m }: { locale: SiteLocale; m: Messages }) {
  const { account, startCheckout } = useAccount();
  const [inputs, setInputs] = useState<CrewInputs>(DEFAULT_INPUTS);
  const qs = `techs=${inputs.techs}&assets=${inputs.assets}&sites=${inputs.sites}&cycle=${inputs.cycle}`;

  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{m.exportTitle}</h1>
        <p>{m.exportDesc}</p>
      </div>
      <div className="ck-panel">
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
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <a className="ck-btn" href={`/api/export/workbook?mode=sample&${qs}`} onClick={() => trackEvent("sample_download")}>{m.btnDownloadSample}</a>
          {account.active ? (
            <a className="ck-btn ck-btn-cta" href={`/api/export/workbook?mode=pro&${qs}`} onClick={() => trackEvent("export_download")}>{m.planProTitle} (.xlsx)</a>
          ) : (
            <button type="button" className="ck-btn ck-btn-cta" onClick={() => startCheckout("pro")}>{m.btnBuyPro}</button>
          )}
        </div>
        <p className="ck-callout" style={{ margin: 0 }}>{m.heroDisclaimer}</p>
      </div>
    </main>
  );
}

export function SubmitPage({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [toolName, setToolName] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState<CategorySlug>("field-service");
  const [pricingModel, setPricingModel] = useState<PricingModel>("commercial");
  const [startingPrice, setStartingPrice] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<{ ok?: boolean; id?: string; msg?: string }>({});

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({});
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolName, website, category, pricingModel, startingPrice, contactEmail, summary, tier: "free" }),
      });
      const data = (await res.json()) as { ok?: boolean; id?: string };
      if (!res.ok || !data.ok) throw new Error("invalid");
      trackEvent("vendor_submitted", { category });
      setStatus({ ok: true, id: data.id });
      setToolName(""); setWebsite(""); setStartingPrice(""); setSummary("");
    } catch {
      setStatus({ ok: false, msg: m.submitError });
    }
  }

  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{m.submitTitle}</h1>
        <p>{m.submitDesc}</p>
      </div>
      <form className="ck-panel ck-form-grid" onSubmit={onSubmit}>
        <div className="ck-field"><label>{m.submitToolName}</label><input className="ck-input" required value={toolName} onChange={(e) => setToolName(e.target.value)} /></div>
        <div className="ck-field"><label>{m.submitWebsite}</label><input className="ck-input" required type="url" placeholder="https://" value={website} onChange={(e) => setWebsite(e.target.value)} /></div>
        <div className="ck-field">
          <label>{m.submitCategory}</label>
          <select className="ck-select" value={category} onChange={(e) => setCategory(e.target.value as CategorySlug)}>
            <option value="field-service">{m.catFsm}</option>
            <option value="cmms-maintenance">{m.catCmms}</option>
            <option value="route-dispatch">{m.catDispatch}</option>
            <option value="equipment-tracking">{m.catEquip}</option>
            <option value="fleet-maintenance">{m.catFleet}</option>
          </select>
        </div>
        <div className="ck-field">
          <label>{m.submitModel}</label>
          <select className="ck-select" value={pricingModel} onChange={(e) => setPricingModel(e.target.value as PricingModel)}>
            <option value="commercial">{m.filterCommercial}</option>
            <option value="freemium">{m.filterFreemium}</option>
            <option value="oss">{m.filterOss}</option>
            <option value="quote">{m.filterQuote}</option>
          </select>
        </div>
        <div className="ck-field"><label>{m.submitStartingPrice}</label><input className="ck-input" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} placeholder="$24 / user / mo" /></div>
        <div className="ck-field"><label>{m.submitEmail}</label><input className="ck-input" required type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} /></div>
        <div className="ck-field ck-form-full"><label>{m.submitSummary}</label><textarea className="ck-textarea" required minLength={10} maxLength={600} value={summary} onChange={(e) => setSummary(e.target.value)} /></div>
        <div className="ck-form-full" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
          <button type="submit" className="ck-btn ck-btn-primary">{m.submitButton}</button>
          <a className="ck-btn" href={localizePath("/pricing", locale)}>{m.planFeaturedTitle} ($29)</a>
        </div>
        {status.ok && <p className="ck-form-full ck-callout" style={{ margin: 0 }}>{m.submitSuccess} <strong>{status.id}</strong></p>}
        {status.ok === false && <p className="ck-form-full ck-callout" style={{ margin: 0, background: "#fbe9e7", color: "#9c2b1e" }}>{status.msg}</p>}
      </form>
    </main>
  );
}

export function AccountPage({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const { account, startGoogleSignIn, signOut } = useAccount();
  return (
    <main className="ck-main">
      <div className="ck-page-head">
        <h1>{m.accountTitle}</h1>
        <p>{m.accountDesc}</p>
      </div>
      <div className="ck-panel" style={{ maxWidth: 680 }}>
        {account.loggedIn ? (
          <>
            <p style={{ fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>{account.email}</p>
            <p style={{ color: "var(--ck-ink-muted)", margin: "0 0 20px" }}>{account.active ? m.accountActivePro : m.accountPlanFree}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {account.active ? (
                <a className="ck-btn ck-btn-cta" href="/api/export/workbook?mode=pro">{m.navExport} (.xlsx)</a>
              ) : (
                <a className="ck-btn ck-btn-cta" href={localizePath("/pricing", locale)}>{m.btnBuyPro}</a>
              )}
              <button type="button" className="ck-btn" onClick={() => signOut()}>{m.btnSignOut}</button>
            </div>
          </>
        ) : (
          <>
            <p style={{ color: "var(--ck-ink-muted)", margin: "0 0 20px" }}>{m.accountSignedOut}</p>
            <button type="button" className="ck-btn ck-btn-primary" onClick={() => startGoogleSignIn(window.location.href)}>{m.btnStartGoogle}</button>
          </>
        )}
      </div>
    </main>
  );
}

export function LegalPage({ locale, m, kind }: { locale: SiteLocale; m: Messages; kind: "privacy" | "terms" | "refund" | "media-credits" }) {
  const titles = { privacy: m.linkPrivacy, terms: m.linkTerms, refund: m.linkRefund, "media-credits": m.linkMediaCredits };
  const body = {
    privacy: "CrewKnot stores minimal vendor submission records, anonymous first-party usage counts, and optional feedback messages. Google sign-in and one-time payments are handled centrally via windseed.app and Dodo Payments. We never sell personal emails.",
    terms: "All published software prices, free thresholds, and open-source repository figures are informational references verified periodically from public vendor sites and GitHub. CrewKnot does not provide safety compliance reviews, inspection sign-off, engineering certification, or legal advice.",
    refund: "One-time workbook purchases ($12) and priority vendor review fees ($29) are digital goods delivered immediately. If a file is corrupted or a payment was charged in duplicate, contact support within 14 days for a full refund.",
    "media-credits": "Product icons, favicons, and website preview thumbnails belong to their respective software vendors and open-source maintainers. Local copies are cached solely for directory identification and link directly back to official vendor domains and GitHub repositories.",
  };
  return (
    <main className="ck-main">
      <div className="ck-page-head"><h1>{titles[kind]}</h1></div>
      <div className="ck-panel ck-prose">
        <p>{body[kind]}</p>
        <p className="ck-callout">{m.heroDisclaimer}</p>
        <a className="ck-btn" href={localizePath("/", locale)}>{m.notFoundBack}</a>
      </div>
    </main>
  );
}
