import { test } from "node:test";
import assert from "node:assert/strict";
import { sprayHours, sprayWindows, kcOn, waterBalance, wheatWeek, WHEAT_TASKS, KC } from "../docs/js/fieldwork.js";

const H = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const hourly = (over = {}) => {
  const n = 24, base = { time: H(n, (i) => `2026-12-02T${String(i).padStart(2, "0")}:00`), temperature_2m: H(n, () => 20), wind_speed_10m: H(n, () => 8), wind_gusts_10m: H(n, () => 15),
    precipitation: H(n, () => 0), precipitation_probability: H(n, () => 5), is_day: H(n, (i) => (i >= 7 && i <= 17 ? 1 : 0)) };
  for (const [k, f] of Object.entries(over)) base[k] = base[k].map((v, i) => f(v, i));
  return base;
};

test("spray hours: daylight, 3-15 km/h, not hot and dry for 4 hours is good", () => {
  const s = sprayHours(hourly(), "2026-12-02T06:10", 24);
  assert.equal(s[0].time, "2026-12-02T06:00"); assert.equal(s[0].status, "no"); assert.ok(s[0].why.includes("dark"));
  assert.equal(s.find((h) => h.time.endsWith("09:00")).status, "good");
});
test("rain within the next 4 hours, strong wind or heat rule an hour out; calm is only fair", () => {
  const s = sprayHours(hourly({ precipitation: (v, i) => (i === 12 ? 2 : 0), wind_speed_10m: (v, i) => (i === 15 ? 22 : i === 16 ? 1 : v), temperature_2m: (v, i) => (i === 17 ? 33 : v) }), "2026-12-02T00:00", 24);
  const at = (h) => s.find((x) => x.time.endsWith(`${h}:00`));
  for (const h of ["09", "10", "11", "12"]) assert.ok(at(h).why.includes("rain"), h);
  assert.equal(at("08").status, "good");
  assert.ok(at("15").why.includes("windy")); assert.equal(at("15").status, "no");
  assert.ok(at("16").why.includes("calm")); assert.equal(at("16").status, "fair");
  assert.ok(at("17").why.includes("hot"));
});
test("windows join good hours, at least 2 hours; fair ones only when no good window exists", () => {
  const s = sprayHours(hourly({ precipitation: (v, i) => (i === 12 ? 2 : 0) }), "2026-12-02T00:00", 24);
  const w = sprayWindows(s);
  assert.deepEqual(w.map((x) => [x.from.slice(11, 13), x.to.slice(11, 13), x.status]), [["07", "08", "good"], ["13", "17", "good"]]);
  const calm = sprayWindows(sprayHours(hourly({ wind_speed_10m: () => 1 }), "2026-12-02T00:00", 24));
  assert.equal(calm[0].status, "fair");
  assert.deepEqual(sprayWindows([]), []);
});
test("FAO-56 crop coefficient curve for wheat (120-day season: 15/25/50/30)", () => {
  assert.equal(kcOn("wheat", 5, 120), 0.3);
  assert.equal(kcOn("wheat", 27.5, 120), 0.725);
  assert.equal(kcOn("wheat", 60, 120), 1.15);
  assert.equal(kcOn("wheat", 120, 120), 0.3);
  assert.equal(kcOn("unknowncrop", 10, 100), null);
  for (const [k, v] of Object.entries(KC)) assert.ok(v[0] > 0 && v[1] >= v[0] && v[2] > 0, k);
});
test("water balance since the last irrigation, and the coming week", () => {
  const time = H(14, (i) => `2026-11-${String(20 + i).padStart(2, "0")}`.replace("2026-11-31", "2026-12-01").replace("2026-11-32", "2026-12-02").replace("2026-11-33", "2026-12-03"));
  const daily = { time: H(14, (i) => new Date(Date.UTC(2026, 10, 20 + i)).toISOString().slice(0, 10)), et0_fao_evapotranspiration: H(14, () => 2), precipitation_sum: H(14, (i) => (i === 3 ? 5 : 0)) };
  const b = waterBalance({ daily, crop: "wheat", sownOn: "2026-11-10", duration: 145, lastIrrigation: "2026-11-22", today: "2026-11-28" });
  assert.equal(b.from, "2026-11-22"); assert.equal(b.fromIrrigation, true); assert.equal(b.days, 6);
  assert.equal(b.rain, 5);
  assert.equal(b.used, 4); // 6 days x Kc 0.3 x 2 mm = 3.6
  assert.equal(b.net, Math.max(0, b.used - 5));
  assert.equal(b.next7 > 0, true);
  const fromSowing = waterBalance({ daily, crop: "wheat", sownOn: "2026-11-10", duration: 145, lastIrrigation: null, today: "2026-11-28" });
  assert.equal(fromSowing.fromIrrigation, false); assert.equal(fromSowing.from, "2026-11-10");
  assert.equal(waterBalance({ daily, crop: "rose", sownOn: "2026-11-10", duration: 100, today: "2026-11-28" }), null);
});
test("this week for wheat follows the sourced stages", () => {
  assert.equal(wheatWeek(21).now[0].id, "cri");
  assert.equal(wheatWeek(30).now[0].id, "weed");
  assert.equal(wheatWeek(42).now[0].id, "till");
  assert.equal(wheatWeek(10).now.length, 0); assert.equal(wheatWeek(10).next.id, "cri"); assert.equal(wheatWeek(10).inDays, 8);
  assert.equal(wheatWeek(-3), null);
  for (const t of WHEAT_TASKS) { assert.ok(t.en && t.hi); assert.ok(!/\d+\s?(ml|g|kg|litre)/i.test(t.en), "no doses: " + t.id); }
});
