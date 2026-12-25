import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { bySlug, commercialItems, estimateMonthlyCost, items, ossItems } from "../src/lib/catalog";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";

test("catalog has 1:1 local logos and previews with zero orphans", () => {
  const root = process.cwd();
  const logoFiles = fs.readdirSync(path.join(root, "public/media/logos")).sort();
  const prevFiles = fs.readdirSync(path.join(root, "public/media/previews")).sort();
  const expectedLogos = items.map((x) => `${x.slug}.png`).sort();
  const expectedPrevs = items.map((x) => `${x.slug}.jpg`).sort();
  assert.deepEqual(logoFiles, expectedLogos);
  assert.deepEqual(prevFiles, expectedPrevs);
  assert.equal(new Set(items.map((x) => x.slug)).size, items.length);
  assert.ok(commercialItems.length >= 35);
  assert.ok(ossItems.length >= 18);
});

test("all compare pairs and guides resolve to valid slugs and files", () => {
  assert.ok(COMPARE_PAIRS.length >= 24);
  for (const p of COMPARE_PAIRS) {
    assert.ok(bySlug.has(p.leftSlug), `Missing leftSlug: ${p.leftSlug}`);
    assert.ok(bySlug.has(p.rightSlug), `Missing rightSlug: ${p.rightSlug}`);
  }
  assert.ok(BUDGET_SCENARIOS.length >= 20);
  assert.equal(GUIDES.length, 4);
  for (const g of GUIDES) {
    assert.ok(fs.existsSync(path.join(process.cwd(), `src/data/guides/${g.slug}.en.json`)));
    assert.ok(fs.existsSync(path.join(process.cwd(), `src/data/guides/${g.slug}.zh.json`)));
  }
});

test("pricing estimator handles per-user, per-asset, and zero-cost OSS", () => {
  const upkeep = bySlug.get("upkeep");
  assert.ok(upkeep);
  assert.equal(estimateMonthlyCost(upkeep, { techs: 5, assets: 25, sites: 2, cycle: "annual" }), 120);

  const atlas = bySlug.get("atlas-cmms");
  assert.ok(atlas);
  assert.equal(estimateMonthlyCost(atlas, { techs: 10, assets: 100, sites: 3, cycle: "annual" }), 0);
});
