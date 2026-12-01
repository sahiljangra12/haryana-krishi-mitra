import { test } from "node:test";
import assert from "node:assert/strict";
import { cropLook, plantLook, skyPhase, weatherLook, KIND } from "../docs/js/scene.js";

const crops = { wheat: { duration: 145, en: "Wheat", hi: "गेहूं" }, paddy: { duration: 130, en: "Paddy", hi: "धान" }, moong_summer: { duration: 65, en: "Summer moong", hi: "गर्मी की मूंग" } };

test("the farmer's own growing crop is shown at its real stage", () => {
  const r = cropLook([{ crop: "wheat", sownOn: "2026-11-10", inputs: [] }], crops, "2026-12-01");
  assert.equal(r.mine, true); assert.equal(r.kind, "wheat"); assert.equal(r.days, 21);
  assert.ok(r.share > 0.14 && r.share < 0.15); assert.equal(r.stage, "growth");
  assert.equal(r.label.en, "My Wheat · day 21 · Growing");
  assert.ok(r.label.hi.startsWith("मेरी फसल: गेहूं"));
});
test("harvested or future records are skipped; the newest growing one wins", () => {
  const recs = [{ crop: "paddy", sownOn: "2026-06-20", harvest: { on: "2026-10-20" } }, { crop: "wheat", sownOn: "2026-11-01" }, { crop: "wheat", sownOn: "2026-12-20" }];
  const r = cropLook(recs, crops, "2026-12-01");
  assert.equal(r.crop, "wheat"); assert.equal(r.days, 30);
});
test("no record: Haryana's usual field for the month", () => {
  assert.equal(cropLook([], crops, "2026-12-01").crop, "wheat");
  assert.equal(cropLook([], crops, "2026-04-10").stage, "ready");
  assert.equal(cropLook([], crops, "2026-05-10").crop, "moong_summer");
  assert.equal(cropLook([], crops, "2026-08-10").crop, "paddy");
  assert.equal(cropLook([], crops, "2026-08-10").label.en, "Kharif season · Paddy");
  assert.equal(cropLook([], crops, "2026-12-01").mine, false);
});
test("plant height, ears and ripe colour follow the stage", () => {
  assert.deepEqual(plantLook(0), { height: 0.25, head: false, ripe: false, harvest: false });
  assert.equal(plantLook(0.6).height, 1); assert.equal(plantLook(0.5).head, true);
  assert.equal(plantLook(0.95).ripe, true); assert.equal(plantLook(1.05).harvest, true);
});
test("time of day uses India Standard Time", () => {
  assert.equal(skyPhase(new Date("2026-12-01T21:00:00Z")).phase, "night");   // 02:30 IST
  assert.equal(skyPhase(new Date("2026-12-01T00:45:00Z")).phase, "dawn");    // 06:15 IST
  assert.equal(skyPhase(new Date("2026-12-01T06:30:00Z")).phase, "day");     // 12:00 IST
  assert.equal(skyPhase(new Date("2026-12-01T06:30:00Z")).sun, 0.5);
  assert.equal(skyPhase(new Date("2026-12-01T12:45:00Z")).phase, "dusk");    // 18:15 IST
});
test("rain only when the forecast says so", () => {
  assert.equal(weatherLook(null), null);
  const dry = weatherLook({ current: { weather_code: 0, temperature_2m: 21.4, precipitation: 0 }, daily: { precipitation_sum: [0], precipitation_probability_max: [5], weather_code: [0] } });
  assert.equal(dry.rain, false); assert.equal(dry.temp, 21); assert.equal(dry.word.en, "Clear"); assert.equal(dry.clouds, 0);
  const wet = weatherLook({ current: { weather_code: 3, precipitation: 0 }, daily: { precipitation_sum: [4], precipitation_probability_max: [70], weather_code: [61] } });
  assert.equal(wet.rain, true); assert.equal(wet.word.en, "Rain");
  const unlikely = weatherLook({ current: { weather_code: 2 }, daily: { precipitation_sum: [2], precipitation_probability_max: [30] } });
  assert.equal(unlikely.rain, false); assert.equal(unlikely.clouds, 0.55);
  assert.equal(weatherLook({ current: { weather_code: 45 }, daily: {} }).fog, true);
});
test("every crop in the app has a look", () => { for (const k of Object.values(KIND)) assert.ok(["wheat", "paddy", "bush", "cane"].includes(k)); });
