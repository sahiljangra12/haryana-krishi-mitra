// A crop already in the ground: what was sown, when, on how many acres, and everything put into it
// since (seed, fertiliser, water, sprays, labour, machines), with what it cost. From that record this
// module works out the crop's age and stage, the expected harvest, the money spent, and the
// nutrients applied against the general dose. Everything stays on the phone (localStorage).
// Pure functions only, so they can be tested; the page is drawn in app.js.

const KG_PER_HA_TO_ACRE = 1 / 2.471;

// Fertilisers a Haryana farmer commonly buys. n/p/k are the fractions of N, P2O5 and K2O in the
// product (the grade printed on the bag); bagKg is the usual bag; price is the MRP per bag where it
// is fixed by the Government of India (urea, DAP) or the 2025-26 average used in soilcard.js (MOP).
export const PRODUCTS = {
  urea: { en: "Urea", hi: "यूरिया", n: 0.46, p: 0, k: 0, bagKg: 45, bagPrice: 266.5 },
  dap: { en: "DAP", hi: "डीएपी", n: 0.18, p: 0.46, k: 0, bagKg: 50, bagPrice: 1350 },
  mop: { en: "MOP (potash)", hi: "एमओपी (पोटाश)", n: 0, p: 0, k: 0.6, bagKg: 50, bagPrice: 1710 },
  ssp: { en: "SSP", hi: "एसएसपी", n: 0, p: 0.16, k: 0, bagKg: 50 },
  npk123216: { en: "NPK 12:32:16", hi: "एनपीके 12:32:16", n: 0.12, p: 0.32, k: 0.16, bagKg: 50 },
  npk102626: { en: "NPK 10:26:26", hi: "एनपीके 10:26:26", n: 0.1, p: 0.26, k: 0.26, bagKg: 50 },
  can: { en: "CAN (calcium ammonium nitrate)", hi: "कैन (कैल्शियम अमोनियम नाइट्रेट)", n: 0.25, p: 0, k: 0, bagKg: 50 },
  zinc: { en: "Zinc sulphate", hi: "जिंक सल्फेट", n: 0, p: 0, k: 0, bagKg: 25 },
  gypsum: { en: "Gypsum", hi: "जिप्सम", n: 0, p: 0, k: 0, bagKg: 50 },
  fym: { en: "Farmyard manure", hi: "गोबर की खाद", n: 0, p: 0, k: 0, bagKg: 50, organic: true },
  vermi: { en: "Vermicompost", hi: "केंचुआ खाद", n: 0, p: 0, k: 0, bagKg: 50, organic: true },
  other: { en: "Other", hi: "अन्य", n: 0, p: 0, k: 0, bagKg: 50 },
};

// what was put into the crop
export const KINDS = {
  seed: { en: "Seed", hi: "बीज", icon: "seed" },
  fert: { en: "Fertiliser", hi: "खाद", icon: "bag" },
  water: { en: "Irrigation", hi: "सिंचाई", icon: "droplet" },
  spray: { en: "Spray", hi: "छिड़काव", icon: "bug-shield" },
  labour: { en: "Labour", hi: "मज़दूरी", icon: "users" },
  machine: { en: "Machine / tractor", hi: "मशीन / ट्रैक्टर", icon: "tractor" },
  other: { en: "Other", hi: "अन्य", icon: "file-text" },
};

export const UNITS = {
  bag: { en: "bags", hi: "बोरी" },
  kg: { en: "kg", hi: "किलो" },
  quintal: { en: "quintals", hi: "क्विंटल" },
  trolley: { en: "trolleys", hi: "ट्रॉली" },
  litre: { en: "litres", hi: "लीटर" },
  hours: { en: "hours", hi: "घंटे" },
  days: { en: "days", hi: "दिन" },
  times: { en: "times", hi: "बार" },
};

const DAY = 864e5;
const toDay = (s) => Date.parse(String(s).slice(0, 10) + "T00:00:00Z");

/** whole days from sowing to `today` (0 on the sowing day; negative if the date is in the future) */
export function daysSince(sownOn, today) {
  const a = toDay(sownOn), b = toDay(today);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.round((b - a) / DAY);
}

// a plain, crop-neutral stage from the share of the crop's duration that has passed
export const STAGES = [
  { upTo: 0.1, id: "start", en: "Germination", hi: "अंकुरण" },
  { upTo: 0.45, id: "growth", en: "Growing", hi: "बढ़वार" },
  { upTo: 0.65, id: "flower", en: "Flowering", hi: "फूल आना" },
  { upTo: 0.9, id: "fill", en: "Grain, pods or tubers forming", hi: "दाना, फली या कंद बनना" },
  { upTo: 1, id: "ripe", en: "Ripening", hi: "पकना" },
  { upTo: Infinity, id: "ready", en: "Time to harvest", hi: "कटाई का समय" },
];
export function stageOf(days, duration) {
  if (days == null || !duration) return null;
  if (days < 0) return { id: "planned", en: "Not sown yet", hi: "अभी बोई नहीं", share: 0 };
  const share = days / duration;
  const s = STAGES.find((x) => share < x.upTo) || STAGES[STAGES.length - 1];
  return { ...s, share: Math.min(1, share) };
}

/** expected harvest date (ISO day) from sowing and the crop's typical duration */
export function harvestDate(sownOn, duration) {
  const a = toDay(sownOn);
  if (!Number.isFinite(a) || !duration) return null;
  return new Date(a + duration * DAY).toISOString().slice(0, 10);
}

/** kilograms of product in one entry, or null when the unit is not a weight */
export function entryKg(e) {
  const q = +e.qty;
  if (!(q > 0)) return null;
  const p = PRODUCTS[e.product] || PRODUCTS.other;
  if (e.unit === "kg") return q;
  if (e.unit === "bag") return q * p.bagKg;
  if (e.unit === "quintal") return q * 100;
  return null;
}

/** N, P2O5 and K2O (kg) in all fertiliser entries */
export function nutrients(inputs) {
  const t = { N: 0, P2O5: 0, K2O: 0 };
  for (const e of inputs || []) {
    if (e.kind !== "fert") continue;
    const kg = entryKg(e), p = PRODUCTS[e.product];
    if (kg == null || !p) continue;
    t.N += kg * p.n; t.P2O5 += kg * p.p; t.K2O += kg * p.k;
  }
  return t;
}

/** the MRP of an entry when it is in bags of a product with a fixed price, else null */
export function suggestedCost(e) {
  const p = PRODUCTS[e.product], q = +e.qty;
  if (!p?.bagPrice || !(q > 0)) return null;
  if (e.unit === "bag") return Math.round(q * p.bagPrice);
  if (e.unit === "kg") return Math.round((q / p.bagKg) * p.bagPrice);
  return null;
}

/** money spent, in total and by kind */
export function spend(inputs) {
  const byKind = {};
  let total = 0;
  for (const e of inputs || []) {
    const c = +e.cost;
    if (!(c > 0)) continue;
    byKind[e.kind] = (byKind[e.kind] || 0) + c;
    total += c;
  }
  return { total, byKind };
}

/**
 * Everything the page shows about one crop record.
 * rec: { crop, sownOn, acres, inputs: [...], harvest?: { on, quintals, price } }
 * crop: the crop from crops.js (needs duration) or null for a crop the farmer typed in
 * rdf: [N, P2O5, K2O] kg/ha general dose for the crop, or undefined
 */
export function summary(rec, crop, rdf, today) {
  const acres = +rec.acres > 0 ? +rec.acres : null;
  const days = daysSince(rec.sownOn, rec.harvest?.on || today);
  const duration = crop?.duration || null;
  const st = stageOf(days, duration);
  const money = spend(rec.inputs);
  const nut = nutrients(rec.inputs);
  const per = (x) => (acres ? x / acres : null);
  const irrigations = (rec.inputs || []).filter((e) => e.kind === "water").reduce((a, e) => a + (e.unit === "times" && +e.qty > 0 ? +e.qty : 1), 0);
  const dose = rdf && acres ? { N: rdf[0] * KG_PER_HA_TO_ACRE, P2O5: rdf[1] * KG_PER_HA_TO_ACRE, K2O: rdf[2] * KG_PER_HA_TO_ACRE } : null;
  const out = {
    days, stage: st, duration,
    harvestDue: duration ? harvestDate(rec.sownOn, duration) : null,
    spent: money.total, spentPerAcre: per(money.total), byKind: money.byKind,
    nutrients: nut, nutrientsPerAcre: acres ? { N: nut.N / acres, P2O5: nut.P2O5 / acres, K2O: nut.K2O / acres } : null,
    dosePerAcre: dose, irrigations,
  };
  if (rec.harvest && +rec.harvest.quintals > 0) {
    const q = +rec.harvest.quintals, price = +rec.harvest.price > 0 ? +rec.harvest.price : null;
    out.yield = q; out.yieldPerAcre = per(q);
    out.income = price ? q * price : null;
    out.profit = price ? q * price - money.total : null;
    out.profitPerAcre = out.profit != null ? per(out.profit) : null;
  }
  return out;
}

/** keeps only well-formed records from storage */
export function clean(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((r) => r && typeof r.id === "string" && typeof r.sownOn === "string" && (typeof r.crop === "string" || typeof r.cropName === "string"))
    .map((r) => ({ ...r, inputs: Array.isArray(r.inputs) ? r.inputs.filter((e) => e && typeof e.id === "string" && KINDS[e.kind]) : [] }));
}
