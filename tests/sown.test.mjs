import test from "node:test";
import assert from "node:assert/strict";
import { daysSince, stageOf, harvestDate, entryKg, nutrients, suggestedCost, spend, summary, clean } from "../docs/js/sown.js";

test("days since sowing", () => {
  assert.equal(daysSince("2026-11-10", "2026-11-10"), 0);
  assert.equal(daysSince("2026-11-10", "2026-12-01"), 21);
  assert.equal(daysSince("2026-12-05", "2026-12-01"), -4);
  assert.equal(daysSince("not a date", "2026-12-01"), null);
});

test("stage follows the share of the crop's duration", () => {
  assert.equal(stageOf(5, 145).id, "start");
  assert.equal(stageOf(30, 145).id, "growth");
  assert.equal(stageOf(80, 145).id, "flower");
  assert.equal(stageOf(110, 145).id, "fill");
  assert.equal(stageOf(140, 145).id, "ripe");
  assert.equal(stageOf(150, 145).id, "ready");
  assert.equal(stageOf(-2, 145).id, "planned");
  assert.equal(stageOf(10, null), null);
});

test("expected harvest date", () => {
  assert.equal(harvestDate("2026-11-10", 145), "2027-04-04");
});

test("kilograms per entry use the product's bag size", () => {
  assert.equal(entryKg({ product: "urea", qty: 2, unit: "bag" }), 90);
  assert.equal(entryKg({ product: "dap", qty: 1, unit: "bag" }), 50);
  assert.equal(entryKg({ product: "urea", qty: 30, unit: "kg" }), 30);
  assert.equal(entryKg({ product: "fym", qty: 2, unit: "trolley" }), null);
  assert.equal(entryKg({ product: "urea", qty: 0, unit: "bag" }), null);
});

test("nutrients from urea and DAP", () => {
  const n = nutrients([
    { kind: "fert", product: "dap", qty: 1, unit: "bag" },  // 50 kg: 9 N, 23 P2O5
    { kind: "fert", product: "urea", qty: 2, unit: "bag" }, // 90 kg: 41.4 N
    { kind: "water", qty: 1 },
  ]);
  assert.equal(Math.round(n.N * 10) / 10, 50.4);
  assert.equal(n.P2O5, 23);
  assert.equal(n.K2O, 0);
});

test("suggested cost from the fixed MRP", () => {
  assert.equal(suggestedCost({ product: "urea", qty: 2, unit: "bag" }), 533);
  assert.equal(suggestedCost({ product: "dap", qty: 25, unit: "kg" }), 675);
  assert.equal(suggestedCost({ product: "ssp", qty: 1, unit: "bag" }), null);
});

test("spend adds up by kind", () => {
  const s = spend([{ kind: "seed", cost: 1800 }, { kind: "fert", cost: 1883 }, { kind: "fert", cost: 533 }, { kind: "water", cost: "" }]);
  assert.equal(s.total, 4216);
  assert.equal(s.byKind.fert, 2416);
  assert.equal(s.byKind.water, undefined);
});

test("summary of a wheat crop with harvest", () => {
  const rec = {
    crop: "wheat", sownOn: "2026-11-10", acres: 2,
    inputs: [
      { id: "a", kind: "seed", cost: 3600 },
      { id: "b", kind: "fert", product: "dap", qty: 2, unit: "bag", cost: 2700 },
      { id: "c", kind: "fert", product: "urea", qty: 4, unit: "bag", cost: 1066 },
      { id: "d", kind: "water", qty: 1 }, { id: "e", kind: "water", qty: 2, unit: "times" },
    ],
    harvest: { on: "2027-04-10", quintals: 40, price: 2600 },
  };
  const s = summary(rec, { duration: 145 }, [150, 60, 30], "2026-12-01");
  assert.equal(s.days, 151);                      // counted to the harvest day
  assert.equal(s.spent, 7366);
  assert.equal(s.spentPerAcre, 3683);
  assert.equal(s.irrigations, 3);
  assert.equal(Math.round(s.nutrientsPerAcre.N * 10) / 10, 50.4);
  assert.equal(Math.round(s.dosePerAcre.N), 61);   // 150 kg/ha is about 61 kg/acre
  assert.equal(s.yieldPerAcre, 20);
  assert.equal(s.income, 104000);
  assert.equal(s.profitPerAcre, (104000 - 7366) / 2);
});

test("clean drops broken records and entries", () => {
  const out = clean([{ id: "x", crop: "wheat", sownOn: "2026-11-10", inputs: [{ id: "1", kind: "fert" }, { kind: "fert" }, { id: "2", kind: "bad" }] }, { id: 3 }, null]);
  assert.equal(out.length, 1);
  assert.equal(out[0].inputs.length, 1);
  assert.deepEqual(clean("nope"), []);
});
