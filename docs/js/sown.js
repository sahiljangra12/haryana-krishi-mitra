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

/* ---------------- methods used, and what to try next season ---------------- */

/** every method the farmer says they use: on any crop record, or for the whole farm */
export function usedMethods(records, farmWide = []) {
  const s = new Set(farmWide || []);
  for (const r of records || []) for (const id of r.methods || []) s.add(id);
  return s;
}

const share = (byKind, k, total) => (total > 0 ? (byKind[k] || 0) / total : 0);

/**
 * Methods to try next season, each with a reason drawn from the farmer's own records.
 * ctx: { records, used: Set, crops: {id: crop}, rdf: {id: [N,P,K] kg/ha}, gwStressed, cardDone, relevant: Set, today }
 * Returns [{ id, en, hi, score }], best first, never a method already in `used`.
 */
export function suggestNext(ctx) {
  const out = new Map();
  const add = (id, score, en, hi) => {
    if (ctx.used?.has(id)) return;
    const had = out.get(id);
    if (!had || had.score < score) out.set(id, { id, score, en, hi });
  };
  const recs = (ctx.records || []).slice().sort((a, b) => String(b.sownOn).localeCompare(String(a.sownOn)));
  const ids = recs.map((r) => r.crop);
  const has = (...c) => ids.some((x) => c.includes(x));

  // what was grown
  if (has("paddy", "basmati")) {
    add("dsr", 90, "You grow paddy. Direct seeding needs no nursery or puddling and uses less water and labour.", "आप धान उगाते हैं। सीधी बिजाई में नर्सरी और कद्दू नहीं चाहिए, पानी और मज़दूरी कम लगती है।");
    add("awd", 80, "You grow paddy. Alternate wetting and drying cuts irrigations without losing yield.", "आप धान उगाते हैं। बारी-बारी गीला-सूखा करने से उपज घटाए बिना सिंचाई कम होती है।");
    add("happyseeder", 85, "Wheat after paddy can be sown straight into the straw, with no burning and no extra ploughing.", "धान के बाद गेहूं सीधे पराली में बोया जा सकता है, न जलाना पड़े, न अलग जुताई।");
    add("baling", 55, "Paddy straw can be baled and sold instead of burnt.", "धान की पराली जलाने की जगह गांठें बनाकर बेची जा सकती है।");
  }
  if (has("wheat", "barley") && !has("moong_summer")) add("summermoong", 70, "The field is empty between wheat harvest and the next sowing. Summer moong fills that gap and adds nitrogen.", "गेहूं कटाई और अगली बुवाई के बीच खेत खाली रहता है। गर्मी की मूंग यह खाली समय भरती है और नाइट्रोजन देती है।");
  const cereals = ["wheat", "paddy", "basmati", "maize", "bajra", "barley"];
  if (recs.length >= 2 && recs.every((r) => cereals.includes(r.crop))) add("pulserotation", 75, "Your recent crops are all cereals. A pulse in the rotation breaks pest cycles and feeds the soil.", "आपकी हाल की सारी फसलें अनाज की हैं। फसल चक्र में दाल से कीट चक्र टूटता है और मिट्टी को भोजन मिलता है।");

  // what the money and fertiliser records show
  let overN = false, noK = false, waterHeavy = false, sprayHeavy = false, fertHeavy = false, labourHeavy = false, machineHeavy = false, loss = false, anyHarvest = false;
  for (const r of recs) {
    const crop = ctx.crops?.[r.crop] || null, s = summary(r, crop, ctx.rdf?.[r.crop], ctx.today);
    const t = s.spent;
    if (s.nutrientsPerAcre && s.dosePerAcre && s.dosePerAcre.N > 0 && s.nutrientsPerAcre.N > s.dosePerAcre.N * 1.15) overN = true;
    if (r.harvest && s.dosePerAcre && s.dosePerAcre.K2O > 0 && s.nutrients.K2O === 0) noK = true;
    if (share(s.byKind, "water", t) > 0.2 || s.irrigations >= 8) waterHeavy = true;
    if (share(s.byKind, "spray", t) > 0.15 || (r.inputs || []).filter((e) => e.kind === "spray").length >= 3) sprayHeavy = true;
    if (share(s.byKind, "fert", t) > 0.3) fertHeavy = true;
    if (share(s.byKind, "labour", t) > 0.3) labourHeavy = true;
    if (share(s.byKind, "machine", t) > 0.3) machineHeavy = true;
    if (r.harvest) anyHarvest = true;
    if (s.profit != null && s.profit < 0) loss = true;
  }
  if (overN) { add("lcc", 88, "Your records show more nitrogen than the general dose. A leaf colour chart tells you when urea is really needed.", "आपके रिकॉर्ड में सामान्य मात्रा से ज़्यादा नाइट्रोजन है। लीफ कलर चार्ट बताता है कि यूरिया सच में कब चाहिए।"); add("shc", 70, "A soil test shows how much fertiliser your field actually needs.", "मिट्टी की जांच बताती है कि आपके खेत को असल में कितनी खाद चाहिए।"); }
  if (noK) add("soilsample", 65, "No potash was recorded on a crop that usually gets some. A soil test shows whether your field needs it.", "जिस फसल में आम तौर पर पोटाश डलता है, उसमें पोटाश दर्ज नहीं है। मिट्टी जांच बताएगी कि खेत को इसकी ज़रूरत है या नहीं।");
  if (waterHeavy) { add("drip", 72, "Irrigation is a big part of your spending. Drip or sprinkler puts the same water where the roots are.", "आपके खर्च में सिंचाई बड़ा हिस्सा है। ड्रिप या फव्वारा उतना ही पानी जड़ों तक पहुंचाता है।"); add("criticalirr", 68, "Irrigating at the critical crop stages gives more grain from fewer irrigations.", "फसल की ज़रूरी अवस्थाओं पर सिंचाई से कम सिंचाई में ज़्यादा दाना मिलता है।"); add("solarpump", 60, "With many irrigations, a solar pump removes the diesel or power cost of pumping.", "ज़्यादा सिंचाई में सोलर पंप डीज़ल या बिजली का खर्च खत्म करता है।"); }
  if (sprayHeavy) { add("ipm", 82, "You spray often. Integrated pest management keeps pests down with fewer sprays.", "आप बार-बार छिड़काव करते हैं। समेकित कीट प्रबंधन कम छिड़काव में कीट रोकता है।"); add("sprayersafety", 60, "With frequent spraying, the right nozzle and protective clothing protect you and save chemical.", "बार-बार छिड़काव में सही नोज़ल और बचाव के कपड़े आपको बचाते हैं और दवा बचाते हैं।"); }
  if (fertHeavy) { add("biofert", 66, "Fertiliser is a large share of your cost. Biofertilisers on the seed cost little and cut urea and DAP.", "आपके खर्च में खाद का बड़ा हिस्सा है। बीज पर जैव उर्वरक सस्ते हैं और यूरिया-DAP कम करते हैं।"); add("vermicompost", 55, "Compost made on the farm replaces part of the bought fertiliser.", "खेत पर बनी खाद खरीदी खाद का कुछ हिस्सा बदल देती है।"); }
  if (labourHeavy) add("zerotill", 62, "Labour is a large share of your cost. Zero-till and direct seeding save field work.", "आपके खर्च में मज़दूरी बड़ा हिस्सा है। ज़ीरो-टिल और सीधी बिजाई से खेत का काम बचता है।");
  if (machineHeavy) add("chc", 64, "Machines are a large share of your cost. Hiring from a custom hiring centre can be cheaper than owning.", "आपके खर्च में मशीन बड़ा हिस्सा है। कस्टम हायरिंग सेंटर से किराये पर लेना ख़रीदने से सस्ता हो सकता है।");
  if (loss) { add("fpo", 78, "A crop in your history made a loss. Selling through an FPO or e-NAM, or storing for a better price, can help.", "आपके इतिहास में एक फसल में घाटा हुआ। FPO या e-NAM से बेचना, या अच्छे भाव तक रखना मदद कर सकता है।"); add("insurance", 74, "Crop insurance protects the money you put in against a bad season.", "फसल बीमा ख़राब मौसम में आपके लगाए पैसे को बचाता है।"); }
  if (recs.length && !anyHarvest) add("insurance", 50, "Crop insurance protects the money you are putting into this crop.", "फसल बीमा इस फसल में लगाए जा रहे पैसे को बचाता है।");

  // the farm and the district
  if (!ctx.cardDone) add("shc", 58, "There is no Soil Health Card in the app yet. Fertiliser advice is better with one.", "ऐप में अभी मृदा स्वास्थ्य कार्ड नहीं है। उसके साथ खाद की सलाह बेहतर होती है।");
  if (ctx.gwStressed) { add("mpmv", 66, "Groundwater in your district is under stress. Moving part of the paddy to other crops earns state support.", "आपके ज़िले में भूजल पर दबाव है। धान का कुछ हिस्सा दूसरी फसलों में बदलने पर राज्य सहायता मिलती है।"); add("farmpond", 45, "Groundwater is under stress here. A farm pond or recharge pit stores monsoon water.", "यहाँ भूजल पर दबाव है। खेत तालाब या रिचार्ज गड्ढा बरसात का पानी बचाता है।"); }
  for (const id of ctx.relevant || []) add(id, 40, "Suits your field and district.", "आपके खेत और ज़िले के लिए ठीक।");

  return [...out.values()].sort((a, b) => b.score - a.score);
}
