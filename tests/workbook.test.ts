import assert from "node:assert/strict";
import { test } from "node:test";
import { unzipSync } from "fflate";
import { buildProcurementWorkbook } from "../src/lib/workbook";

test("sample workbook generates 5 valid worksheets", () => {
  const bytes = buildProcurementWorkbook({
    mode: "sample",
    inputs: { techs: 5, assets: 25, sites: 2, cycle: "annual" },
  });
  assert.ok(bytes.byteLength > 2000);
  const files = unzipSync(bytes);
  const wbXml = new TextDecoder().decode(files["xl/workbook.xml"]);
  assert.ok(wbXml.includes("Inputs &amp; KPI"));
  assert.ok(wbXml.includes("Rate Matrix"));
  assert.ok(wbXml.includes("Scaling Scenarios"));
  assert.ok(wbXml.includes("OSS Maintenance"));
  assert.ok(wbXml.includes("Full Catalog"));
});

test("pro workbook includes full commercial matrix and formula tags", () => {
  const bytes = buildProcurementWorkbook({
    mode: "pro",
    inputs: { techs: 10, assets: 60, sites: 3, cycle: "monthly" },
  });
  const files = unzipSync(bytes);
  const s2 = new TextDecoder().decode(files["xl/worksheets/sheet2.xml"]);
  assert.ok(s2.includes("<f>"));
  assert.ok(bytes.byteLength > 7000);
});

test("workbook contains informational disclaimer", () => {
  const bytes = buildProcurementWorkbook({
    mode: "sample",
    inputs: { techs: 3, assets: 15, sites: 1, cycle: "annual" },
  });
  const files = unzipSync(bytes);
  const s1 = new TextDecoder().decode(files["xl/worksheets/sheet1.xml"]);
  assert.ok(s1.includes("Not safety compliance"));
});
