import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanName, cleanProfile } from "../docs/js/farmer.js";

test("names in English and Hindi are kept; markup and digits are dropped", () => {
  assert.equal(cleanName("  Sahil  "), "Sahil");
  assert.equal(cleanName("साहिल"), "साहिल");
  assert.equal(cleanName("Ram  Kumar"), "Ram Kumar");
  assert.equal(cleanName("<b>Sahil</b>"), "bSahilb");
  assert.equal(cleanName("Sahil123"), "Sahil");
  assert.equal(cleanName("   "), null);
  assert.equal(cleanName(42), null);
  assert.equal(cleanName("a".repeat(50)).length, 30);
});

test("the profile keeps the name", () => {
  assert.equal(cleanProfile({ name: "Sahil" }).name, "Sahil");
  assert.equal(cleanProfile({}).name, null);
});

import { HERO, heroURL, heroSrcset } from "../docs/js/images.js";
test("hero pictures: standard widths up to 3840, never wider than the original", () => {
  for (const h of HERO) {
    const set = heroSrcset(h).split(", ");
    const widths = set.map((s) => +s.split(" ")[1].replace("w", ""));
    assert.ok(widths.every((w) => w <= h.w), h.id);
    assert.equal(widths.at(-1), h.w);
    assert.ok(set.every((s) => s.startsWith("https://upload.wikimedia.org/wikipedia/commons/")));
    assert.ok(h.license && h.author && h.page.startsWith("https://commons.wikimedia.org/wiki/File:"));
  }
  assert.equal(HERO.length, 4);
  assert.equal(heroURL(HERO[1], 1920), "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Wheat_in_Punjab%2C_India.jpg/1920px-Wheat_in_Punjab%2C_India.jpg");
  assert.ok(heroSrcset(HERO[1]).includes("3840px-Wheat_in_Punjab%2C_India.jpg 3840w"));
  assert.ok(!heroSrcset(HERO[3]).includes("3840w") || HERO[3].w > 3840);
});

import { hlsDays, hlsTiles, HLS_IDS } from "../docs/js/rs.js";
test("HLS: four days ending two days back, oldest first; GIBS level-12 tiles", () => {
  assert.deepEqual(hlsDays("2026-12-01"), ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29"]);
  assert.equal(hlsTiles(HLS_IDS[0], "2026-11-29"), "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/HLS_S30_Nadir_BRDF_Adjusted_Reflectance/default/2026-11-29/GoogleMapsCompatible_Level12/{z}/{y}/{x}.png");
});
