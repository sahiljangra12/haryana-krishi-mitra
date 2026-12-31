// The little farm in the black top panel: which crop grows there and how far, the time of day in Haryana,
// and today's weather. Plain functions, so they can be tested; app.js draws the result.
import { daysSince, stageOf } from "./sown.js?v=20261231100501";

/** how each crop is drawn in the panel */
export const KIND = {
  wheat: "wheat", barley: "wheat",
  paddy: "paddy", basmati: "paddy",
  maize: "cane", bajra: "cane", sugarcane: "cane",
  mustard: "bush", gram: "bush", moong: "bush", moong_summer: "bush", cotton: "bush", guar: "bush", potato: "bush", onion_rabi: "bush",
};

/* When the farmer has no crop recorded, the panel shows Haryana's usual field for the month:
   rabi wheat from November, harvested in April; summer moong in May; kharif paddy from June, ripe in October. */
const SEASON = [
  // month 1..12: [crop, share of the crop's life]
  null, ["wheat", 0.45], ["wheat", 0.62], ["wheat", 0.85], ["wheat", 1.02], ["moong_summer", 0.4], ["paddy", 0.12],
  ["paddy", 0.3], ["paddy", 0.5], ["paddy", 0.75], ["paddy", 1.02], ["wheat", 0.08], ["wheat", 0.25],
];

/**
 * What to grow in the panel.
 * records: the farmer's sown crops; crops: { id: { duration, en, hi } }; today: "YYYY-MM-DD".
 * Returns { kind, crop, share (0..1.1), stage, mine, days, label: { en, hi } }.
 */
export function cropLook(records, crops, today) {
  const growing = (records || []).filter((r) => !r.harvest && r.sownOn && r.sownOn <= today).sort((a, b) => String(b.sownOn).localeCompare(String(a.sownOn)))[0];
  if (growing) {
    const c = crops?.[growing.crop], days = daysSince(growing.sownOn, today), st = stageOf(days, c?.duration);
    if (st) {
      const name = { en: growing.cropName || c?.en || growing.crop, hi: c?.hi || growing.cropName || growing.crop };
      return { kind: KIND[growing.crop] || "bush", crop: growing.crop, share: Math.min(1.1, st.share ?? 0), stage: st.id, mine: true, days,
        label: { en: `My ${name.en} · day ${days} · ${st.en}`, hi: `मेरी फसल: ${name.hi} · ${days}वां दिन · ${st.hi}` } };
    }
  }
  const m = +today.slice(5, 7), [crop, share] = SEASON[m];
  const c = crops?.[crop], st = stageOf(Math.round(share * 100), 100);
  const season = m >= 11 || m <= 4 ? { en: "Rabi", hi: "रबी" } : m === 5 ? { en: "Summer", hi: "गर्मी" } : { en: "Kharif", hi: "खरीफ़" };
  return { kind: KIND[crop], crop, share, stage: st.id, mine: false, days: null,
    label: { en: `${season.en} season · ${c?.en || crop}`, hi: `${season.hi} मौसम · ${c?.hi || crop}` } };
}

/** how the plants look at a stage: height (0.25 sprout .. 1 full), whether ears or flowers show, ripe colour */
export function plantLook(share) {
  const s = Math.max(0, share);
  return { height: +(0.25 + 0.75 * Math.min(1, s / 0.6)).toFixed(3), head: s >= 0.45, ripe: s >= 0.9, harvest: s >= 1 };
}

/**
 * Time of day in Haryana (India Standard Time, UTC+5:30) for the panel's sky.
 * Returns { phase: night|dawn|day|dusk, sun (0..1 across the sky, day only), hour }.
 */
export function skyPhase(date = new Date()) {
  const ist = new Date(date.getTime() + 5.5 * 3600e3), h = ist.getUTCHours() + ist.getUTCMinutes() / 60;
  const phase = h < 5.5 || h >= 19.5 ? "night" : h < 7 ? "dawn" : h < 17.5 ? "day" : "dusk";
  return { phase, sun: phase === "night" ? null : Math.min(1, Math.max(0, (h - 6) / 12)), hour: +h.toFixed(2) };
}

/**
 * Today's weather for the panel, from the Open-Meteo forecast the app already loads.
 * Rain falls only when it is raining now, or today's forecast gives at least 1 mm with a 50 % chance or more.
 * Returns null when there is no forecast.
 */
export function weatherLook(fc) {
  if (!fc || !fc.daily) return null;
  const code = fc.current?.weather_code ?? fc.daily.weather_code?.[0] ?? 0;
  const mm = fc.daily.precipitation_sum?.[0] ?? 0, pr = fc.daily.precipitation_probability_max?.[0] ?? 0;
  const rainNow = (fc.current?.precipitation ?? 0) > 0 || (code >= 51 && code <= 67) || (code >= 80 && code <= 99);
  const rain = rainNow || (mm >= 1 && pr >= 50);
  const clouds = code >= 3 || rain ? 0.9 : code === 2 ? 0.55 : code === 1 ? 0.25 : 0;
  const fog = code === 45 || code === 48;
  const temp = fc.current?.temperature_2m ?? null;
  const word = fog ? { en: "Fog", hi: "कोहरा" } : rain ? { en: "Rain", hi: "बारिश" } : code >= 3 ? { en: "Cloudy", hi: "बादल" } : code >= 1 ? { en: "Some cloud", hi: "हल्के बादल" } : { en: "Clear", hi: "साफ़" };
  return { rain, heavy: mm >= 10 || code >= 63, clouds, fog, temp: temp == null ? null : Math.round(temp), word };
}
