// Krishi Mitra illustrations. Every method, problem, scheme and institute gets a small scene
// drawn here in SVG: a toned sky, a soft field horizon with crop rows, and a white medallion
// with the topic's own icon (the <symbol>s in index.html). Nothing is fetched, so the pictures
// show offline and on slow phones; a real photo, where one exists, is laid on top of the scene.

export const TONES = {
  water: ["#145f6b", "#2a8f8a", "#7cc8c0"],
  soil: ["#5a4434", "#86654a", "#c9a98a"],
  residue: ["#7a3f25", "#a85c38", "#e0a582"],
  pest: ["#3f5a2e", "#66854a", "#b5cf98"],
  income: ["#0f5535", "#2c8a5a", "#8fd3a9"],
  gov: ["#243f62", "#3d6693", "#a8c4e2"],
  learn: ["#17493c", "#2f7a63", "#9bd1bd"],
  market: ["#244f78", "#3f78a8", "#a9cbe9"],
  help: ["#123f2b", "#1f6a45", "#8fd3a9"],
  organic: ["#2f5d3a", "#4e8a5a", "#a8d4a0"],
  energy: ["#1f4f6b", "#3a7a9c", "#9fcbe0"],
  animals: ["#5e4330", "#8a6a4d", "#dcc2a4"],
  harvest: ["#55473c", "#7f6a58", "#d3bfac"],
  climate: ["#2b4f7a", "#4f79a8", "#b0cdea"],
  trees: ["#1f4d34", "#3d7a52", "#9fcfab"],
};

// one icon per farming method (ids as in techniques.js)
export const TECH_ICON = {
  dsr: "seed-drill", mpmv: "rotate-crop", laser: "level", happyseeder: "seeder", zerotill: "zero-till",
  drip: "drip", awd: "pipe-level", beds: "beds", ipm: "bug-shield", seedtreat: "seed-shield", shc: "soil-card",
  greenmanure: "leaf-down", gypsum: "bag", summermoong: "pod", lcc: "leaf-chart", fpo: "users", insurance: "umbrella",
  naturalfarm: "leaf", vermicompost: "worm", compost: "layers", biofert: "seed", trichoderma: "seed-shield", criticalirr: "droplet",
  farmpond: "pond", mulch: "layers", intercrop: "intercrop", pulserotation: "pod", soilsample: "flask-conical", baling: "package",
  decomposer: "leaf-down", solarpump: "solar", chc: "tractor", sprayersafety: "shield-check", ifs: "rotate-crop", fodder: "sprout",
  dairy: "cow", beekeeping: "bee", fish: "fish", mushroom: "mushroom", harvestright: "wheat", storage: "silo", grading: "package",
  valueadd: "jar", agromet: "cloud-sun", heatfrost: "thermometer", agroforestry: "trees", polyhouse: "greenhouse", kitchengarden: "sprout", kcc: "card",
};
export const SCHEME_ICON = { pmkisan: "wallet", pmfby: "umbrella", shc: "soil-card", mfmb: "file-text", mpmv: "rotate-crop", micro: "drip", orchard: "apple", bhavantar: "scale" };
export const INST_ICON = { hau: "graduation-cap", mhu: "apple", iiwbr: "wheat", cssri: "waves", ndri: "milk", bawal: "sun" };
export const PROBLEM_TONE = { soil: "soil", disease: "pest", water: "water", salt: "water", grow: "income", orchard: "learn", sell: "market", money: "gov" };

let n = 0;
// kind: "card" (wide, 16:9), "banner" (very wide strip), "square"
export function art(tone, icon, kind = "card") {
  const [a, b, c] = TONES[tone] || TONES.help;
  const id = "ka" + (++n);
  const W = 320, H = kind === "banner" ? 120 : kind === "square" ? 320 : 180;
  const cx = kind === "banner" ? 250 : W / 2, cy = kind === "banner" ? H / 2 : H * 0.44;
  const r = kind === "banner" ? 34 : kind === "square" ? 70 : 40;
  const horizon = H * (kind === "banner" ? 0.66 : 0.7);
  // crop rows that run toward a vanishing point on the horizon
  const vx = W * 0.5, rows = [];
  for (let i = -6; i <= 6; i++) rows.push(`M${vx} ${horizon} L${vx + i * 70} ${H + 4}`);
  return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="${id}g" cx="0.78" cy="0.18" r="0.6"><stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#${id}s)"/><rect width="${W}" height="${H}" fill="url(#${id}g)"/>
    <circle cx="${W * 0.14}" cy="${H * 0.2}" r="${H * 0.36}" fill="#fff" fill-opacity="0.05"/>
    <path d="M0 ${horizon - 6} C${W * 0.2} ${horizon - 16} ${W * 0.35} ${horizon - 2} ${W * 0.55} ${horizon - 10} S${W * 0.85} ${horizon - 4} ${W} ${horizon - 14} V${H} H0z" fill="${c}" fill-opacity="0.22"/>
    <rect y="${horizon}" width="${W}" height="${H - horizon}" fill="${a}" fill-opacity="0.35"/>
    <path d="${rows.join(" ")}" stroke="${c}" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="#fff" fill-opacity="0.14"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>
    <svg x="${cx - r * 0.58}" y="${cy - r * 0.58}" width="${r * 1.16}" height="${r * 1.16}" viewBox="0 0 24 24" style="color:${a}"><use href="#i-${icon}"/></svg>
  </svg>`;
}
// crops by the kind of plant, for small chips
export const CROP_ICON = { wheat: "wheat", barley: "wheat", paddy: "wheat", basmati: "wheat", bajra: "wheat", maize: "wheat", mustard: "leaf", gram: "pod", moong: "pod", moong_summer: "pod", guar: "pod", cotton: "leaf", potato: "sprout", onion_rabi: "sprout", sugarcane: "sprout" };
// a small icon beside each page's title
export const PAGE_ICON = {
  techniques: "book-open-text", schemes: "landmark", kvk: "phone", inst: "graduation-cap", solve: "search", exp: "users", sell: "store", ledger: "wallet",
  store: "truck", fpo: "users", year: "calendar", soilcard: "soil-card", board: "handshake", prices: "indian-rupee", weather: "cloud-sun", advice: "sprout",
  farm: "user-round", crops: "sprout", plan: "apple", share: "handshake", about: "info", more: "layers", admin: "shield-check",
};
