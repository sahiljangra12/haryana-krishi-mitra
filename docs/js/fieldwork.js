// Field work: the best hours to spray, how much water the crop has used since the last irrigation,
// and what to do this week for wheat. Plain functions over the Open-Meteo forecast and the farmer's own records.
//
// Sources
//  - Spraying weather: Australian Bureau of Meteorology "Weather guidelines for pesticide spraying"
//    (steady wind ideally 3-15 km/h, avoid calm and gusty wind, avoid heat); GRDC "Weather essentials for
//    pesticide application" (avoid above 30 °C, start only after sunrise). Rain soon after a spray washes it off;
//    labels give 1 to 6 hours, so the app asks for 4 dry hours and says the label comes first.
//  - Crop water use: FAO Irrigation and Drainage Paper 56 (ETc = Kc x ETo; Table 12 Kc values; Table 11 stage
//    lengths for wheat in India: 15/25/50/30 of 120 days).
//  - Wheat irrigation stages: crown root initiation 20-25 days after sowing, tillering 40-45, jointing 60-65,
//    flowering 80-85, milk 100-105, dough 115-120 (agropedia, IIT Kanpur; the same stages in ICAR-IIWBR advice);
//    urea split at the first irrigation (ICAR-IIWBR); weed control around 30 days after sowing, and weeds
//    compete hardest 30-45 days after sowing (Indian Farming, ICAR).

/* ---------------- spraying ---------------- */
export const SPRAY = { windMin: 3, windMax: 15, tempMax: 30, dryHours: 4, rainProb: 40 };

/**
 * Hour-by-hour spraying conditions for the next `hours` hours.
 * hourly: Open-Meteo hourly block (time, temperature_2m, wind_speed_10m, wind_gusts_10m, precipitation,
 * precipitation_probability, is_day). now: ISO time "YYYY-MM-DDTHH:MM" (local, Asia/Kolkata).
 * Returns [{ time, status: "good"|"fair"|"no", why: [codes] }].
 */
export function sprayHours(hourly, now, hours = 48) {
  if (!hourly?.time?.length) return [];
  const start = Math.max(0, hourly.time.findIndex((t) => t >= now.slice(0, 13)));
  const out = [];
  for (let i = start; i < Math.min(hourly.time.length, start + hours); i++) {
    const why = [];
    const w = hourly.wind_speed_10m?.[i], g = hourly.wind_gusts_10m?.[i], t = hourly.temperature_2m?.[i];
    if (hourly.is_day && hourly.is_day[i] === 0) why.push("dark");
    let rainSoon = false;
    for (let k = i; k < Math.min(hourly.time.length, i + SPRAY.dryHours); k++) {
      if ((hourly.precipitation?.[k] ?? 0) >= 0.2 || (hourly.precipitation_probability?.[k] ?? 0) >= SPRAY.rainProb) rainSoon = true;
    }
    if (rainSoon) why.push("rain");
    if (w != null && w > SPRAY.windMax) why.push("windy");
    else if (g != null && g > 25) why.push("gusty");
    if (w != null && w < SPRAY.windMin) why.push("calm");
    if (t != null && t > SPRAY.tempMax) why.push("hot");
    const hard = why.some((x) => ["dark", "rain", "windy", "hot"].includes(x));
    out.push({ time: hourly.time[i], status: hard ? "no" : why.length ? "fair" : "good", why, wind: w, temp: t });
  }
  return out;
}

/** joins good (and, failing those, fair) hours into windows of at least 2 hours, best first */
export function sprayWindows(list) {
  const pick = (ok) => {
    const wins = [];
    let cur = null;
    for (const h of list) {
      if (ok(h)) { if (!cur) cur = { from: h.time, to: h.time, hours: 0, status: h.status }; cur.to = h.time; cur.hours++; }
      else if (cur) { wins.push(cur); cur = null; }
    }
    if (cur) wins.push(cur);
    return wins.filter((w) => w.hours >= 2);
  };
  const good = pick((h) => h.status === "good");
  return good.length ? good : pick((h) => h.status !== "no").map((w) => ({ ...w, status: "fair" }));
}

/* ---------------- crop water use (FAO-56) ---------------- */
// Kc initial / mid-season / end, FAO-56 Table 12 (a range is given as its middle). Crops not in the table use the
// nearest one, said in `as`.
export const KC = {
  wheat: [0.3, 1.15, 0.3], barley: [0.3, 1.15, 0.25],
  paddy: [1.05, 1.2, 0.75], basmati: [1.05, 1.2, 0.75],
  maize: [0.3, 1.2, 0.48], bajra: [0.3, 1.0, 0.3, "millet"], sugarcane: [0.4, 1.25, 0.75],
  cotton: [0.35, 1.18, 0.6], mustard: [0.35, 1.08, 0.35, "rapeseed"], gram: [0.4, 1.0, 0.35, "chick pea"],
  moong: [0.4, 1.05, 0.48, "green gram"], moong_summer: [0.4, 1.05, 0.48, "green gram"], guar: [0.4, 1.05, 0.48, "green gram (nearest)"],
  potato: [0.5, 1.15, 0.75], onion_rabi: [0.7, 1.05, 0.75],
};
// share of the season in each stage: initial, development, mid-season, late (FAO-56 Table 11, wheat in India)
const STAGE_SHARE = [15 / 120, 25 / 120, 50 / 120, 30 / 120];

/** crop coefficient on a given day of the season (FAO-56 Kc curve: flat, rising, flat, falling) */
export function kcOn(crop, day, duration) {
  const k = KC[crop]; if (!k || !duration) return null;
  const [a, b, c] = STAGE_SHARE.map((s) => s * duration), d1 = a, d2 = a + b, d3 = a + b + c;
  if (day <= d1) return k[0];
  if (day <= d2) return +(k[0] + ((day - d1) / b) * (k[1] - k[0])).toFixed(3);
  if (day <= d3) return k[1];
  if (day <= duration) return +(k[1] + ((day - d3) / (duration - d3)) * (k[2] - k[1])).toFixed(3);
  return k[2];
}

/**
 * Water the crop has used since the last irrigation (or since sowing), against the rain, and the coming week.
 * daily: { time: [...], et0_fao_evapotranspiration: [...], precipitation_sum: [...] } covering past and future days.
 * Returns null when the crop or the data is missing.
 */
export function waterBalance({ daily, crop, sownOn, duration, lastIrrigation, today }) {
  if (!daily?.time?.length || !KC[crop] || !sownOn) return null;
  const from = lastIrrigation && lastIrrigation > sownOn ? lastIrrigation : sownOn;
  const dayN = (iso) => Math.round((Date.parse(iso) - Date.parse(sownOn)) / 864e5);
  let used = 0, rain = 0, days = 0, next = 0, nextRain = 0, nextDays = 0;
  daily.time.forEach((t, i) => {
    const et0 = daily.et0_fao_evapotranspiration?.[i], p = daily.precipitation_sum?.[i] ?? 0;
    if (et0 == null) return;
    const kc = kcOn(crop, dayN(t), duration);
    if (t > from && t <= today) { used += kc * et0; rain += p; days++; }
    else if (t > today && nextDays < 7) { next += kc * et0; nextRain += p; nextDays++; }
  });
  const round = (x) => Math.round(x);
  return { from, fromIrrigation: from === lastIrrigation, days, used: round(used), rain: round(rain), net: Math.max(0, round(used - rain)),
    next7: round(next), nextRain: round(nextRain), kcNow: kcOn(crop, dayN(today), duration), as: KC[crop][3] || null };
}

/* ---------------- this week for wheat ---------------- */
// days after sowing; irrigation stages and the urea split as in the sources above. No product names or doses:
// the farmer gets those from the soil card plan, the KVK or the label.
export const WHEAT_TASKS = [
  { from: 0, to: 7, id: "sow", en: "Sowing week: phosphorus and potash go in at sowing; keep the field free of standing water.", hi: "बुवाई का हफ़्ता: फ़ॉस्फ़ोरस और पोटाश बुवाई के समय डालें; खेत में पानी न खड़ा रहने दें।" },
  { from: 18, to: 26, id: "cri", water: true, en: "First irrigation, at crown root initiation (20-25 days). It is the most important one. Give the first split of urea with it.", hi: "पहली सिंचाई, शिखर जड़ बनने पर (20-25 दिन)। यह सबसे ज़रूरी सिंचाई है। यूरिया की पहली किस्त इसके साथ दें।" },
  { from: 27, to: 38, id: "weed", en: "Weed control: weeds such as gulli danda (Phalaris minor) compete hardest from 30 to 45 days. Ask the KVK which weedicide works in your area; spray in a good spray window.", hi: "खरपतवार नियंत्रण: गुल्ली डंडा जैसे खरपतवार 30 से 45 दिन में सबसे ज़्यादा नुकसान करते हैं। अपने इलाके में कौन सी दवा काम करती है, KVK से पूछें; छिड़काव के अच्छे समय में करें।" },
  { from: 38, to: 46, id: "till", water: true, en: "Second irrigation, at tillering (40-45 days). Give the second split of urea with it.", hi: "दूसरी सिंचाई, कल्ले निकलते समय (40-45 दिन)। यूरिया की दूसरी किस्त इसके साथ दें।" },
  { from: 58, to: 66, id: "joint", water: true, en: "Third irrigation, at jointing (60-65 days).", hi: "तीसरी सिंचाई, गांठ बनते समय (60-65 दिन)।" },
  { from: 66, to: 95, id: "rust", en: "Check leaves for yellow rust in cool, humid weather (yellow powder in stripes). Report it to the KVK early.", hi: "ठंडे और नम मौसम में पत्तों पर पीला रतुआ देखें (धारियों में पीला पाउडर)। जल्दी KVK को बताएं।" },
  { from: 78, to: 86, id: "flower", water: true, en: "Fourth irrigation, at flowering (80-85 days). Do not irrigate in strong wind: the crop can fall over.", hi: "चौथी सिंचाई, फूल आने पर (80-85 दिन)। तेज़ हवा में सिंचाई न करें: फसल गिर सकती है।" },
  { from: 98, to: 106, id: "milk", water: true, en: "Fifth irrigation, at the milk stage (100-105 days). A light irrigation helps in a hot spell.", hi: "पांचवीं सिंचाई, दूधिया अवस्था में (100-105 दिन)। गर्मी पड़े तो हल्की सिंचाई मदद करती है।" },
  { from: 113, to: 121, id: "dough", water: true, en: "Last irrigation, at the dough stage (115-120 days), only if the soil is dry.", hi: "आख़िरी सिंचाई, दाना सख़्त होते समय (115-120 दिन), अगर मिट्टी सूखी हो।" },
  { from: 125, to: 160, id: "harvest", en: "Harvest when the grain is hard and dry. Register the crop on Meri Fasal Mera Byora before selling at MSP; make the mandi gate pass on e-Kharid.", hi: "दाना सख़्त और सूखा हो तो कटाई करें। MSP पर बेचने से पहले 'मेरी फसल मेरा ब्योरा' पर फसल दर्ज करें; मंडी का गेट पास e-Kharid पर बनाएं।" },
];

/** this week's job and the next one for a wheat crop sown `days` days ago */
export function wheatWeek(days) {
  if (days == null || days < 0) return null;
  const now = WHEAT_TASKS.filter((t) => days >= t.from && days <= t.to);
  const next = WHEAT_TASKS.find((t) => t.from > days) || null;
  return { now, next, inDays: next ? next.from - days : null };
}
