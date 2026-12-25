import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const mode = process.argv[2] || "verify";
const runner = fileURLToPath(new URL("../../directory-sites-docs/shared/site-verify-runner.mjs", import.meta.url));
const pw = fileURLToPath(new URL("../node_modules/playwright-core", import.meta.url));
const origin = process.env.SITE_ORIGIN || "https://crewknot.windseed.app";

const opts =
  mode === "integration"
    ? [
        "--search-term", "MaintainX",
        "--card-selector", "article.ck-card",
        "--compare-btn", "Compare",
        "--compare-bar", "Open comparison",
        "--extra-route", "/tools/maintainx",
        "--notfound-link", "Return to directory",
        "--playwright-path", pw,
      ]
    : [
        "--product-id", "crew-knot-dir",
        "--brand", "CrewKnot",
        "--routes", "/,/zh,/ja,/de,/compare,/compare/maintainx-vs-upkeep,/budget,/budget/crew-5techs-25assets-annual,/guides,/guides/field-service-and-dispatch-pricing-2026,/pricing,/export,/submit,/account,/privacy,/terms,/refund,/media-credits,/tools/maintainx,/tools/upkeep,/tools/servicem8,/tools/fleetio",
      ];

const result = spawnSync(process.execPath, [runner, mode, "--origin", origin, ...opts, ...process.argv.slice(3)], { stdio: "inherit" });
process.exit(result.status ?? 1);
