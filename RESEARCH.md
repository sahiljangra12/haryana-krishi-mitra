# What other farm apps in India do, and what Krishi Mitra took from them

December 2026. A review of the apps and portals Haryana farmers already use, to find what Krishi Mitra was missing. Krishi Mitra stays free, has no shop and keeps the farmer's data on the phone, so features that depend on selling inputs, paid agronomists or field sensors were left out.

## The apps and portals looked at

| App or portal | Who runs it | What it is known for | What fits Krishi Mitra |
|---|---|---|---|
| Kisan Suvidha | Ministry of Agriculture | Weather, mandi prices, dealers, plant protection advice, schemes; free, no products to sell | Already covered: mandi prices, weather, schemes |
| Meghdoot | IMD, IITM, ICAR | District and block weather forecasts and crop advisories written by agromet units, every Tuesday and Friday | The idea of weather turned into farm actions: the new spray-time finder and crop water estimate |
| Damini | IITM | Lightning warnings | Linked from the methods library; no open feed to build on |
| Plantix | PEAT (private) | Diagnosing disease from a photo of a leaf | Not built: needs a trained image model. The app's guided problem finder and the KVK remain the route |
| AgroStar, DeHaat, Gramophone | Private | Advice plus a shop for seeds, fertiliser and pesticide | Not built: Krishi Mitra sells nothing |
| BharatAgri | Private (paid) | A crop calendar: what to do at each stage of the farmer's own crop | Built for wheat, free, from ICAR-IIWBR and IIT Kanpur's agropedia: "This week" on the crop card |
| Fasal | Private (sensors) | Irrigation and spray advice from field sensors | Built without sensors: crop water use from FAO-56 and the forecast, and spray hours from the forecast |
| ICAR irrigation apps (e.g. Ikshu Kedar for sugarcane) | ICAR | Irrigation scheduling from the water balance | Same method as the crop water estimate |
| Meri Fasal Mera Byora | Haryana Agriculture Department | Crop registration each season; required to sell at MSP | Already linked; now explained as step 1 of selling at MSP |
| e-Kharid | Haryana Agricultural Marketing Board, Food & Supplies | Mandi gate pass from home, J-form and payment status | Added as steps 2 and 3 of selling at MSP |

## What was built

1. **Best time to spray** (Weather page, and the next good time on Home). Hour by hour for 48 hours from the Open-Meteo forecast. Good means daylight, wind 3 to 15 km/h, below 30 °C and no rain for the next 4 hours (Australian Bureau of Meteorology and GRDC spraying guidelines; 4 hours because labels ask for 1 to 6). Calm air is only "possible", because fine droplets hang and drift. The forecast wind is at 10 m height; the product label comes first.
2. **Crop water** (each growing crop's card). Water used since the last recorded irrigation (or since sowing) = FAO-56 crop coefficient for the crop's stage x reference evapotranspiration (Open-Meteo, past 92 days and next 7), next to the rain in that time and the coming week's need. Kc values from FAO-56 Table 12, stage lengths from Table 11 (wheat in India: 15/25/50/30 of 120 days, scaled to each crop's duration). It is an estimate for a well-watered crop; soil and variety change it.
3. **This week for wheat** (the crop card). Irrigations at crown root initiation 20-25 days after sowing, tillering 40-45, jointing 60-65, flowering 80-85, milk 100-105 and dough 115-120; the urea splits with the first and second irrigations; weed control around 30 days, when weeds such as gulli danda compete hardest (30-45 days); yellow rust checks in cool, humid weather; registration on Meri Fasal Mera Byora before selling. No product names and no doses: those come from the soil card plan, the KVK or the label. Other crops get the water estimate and spray times; their week-by-week lists will be added only with a source of the same standing.
4. **Selling at MSP in Haryana, in three steps**: register on Meri Fasal Mera Byora every season; make the mandi gate pass in the e-Kharid app; check the J-form and payment on e-Kharid.

## Also fixed while doing this

Dates on the forecast, the weather warnings and the satellite checks were shown one day early on phones set to a time zone west of India, and some month checks read 1 March as February there. All plain dates are now read in India Standard Time.

## Sources

- Kisan Suvidha, Plantix, BharatAgri, AgroStar, DeHaat: comparisons by Khetiyaar (2026), Takṣa (2026) and the app stores.
- Meghdoot: IMD press release, 24 August 2022; Ministry of Earth Sciences replies in Parliament (2022-2023); CGIAR (2024).
- Meri Fasal Mera Byora and e-Kharid: Haryana Vidhan Sabha answers on the portal; The Tribune (2024-2026); Millennium Post (gate passes from home).
- Spraying weather: Australian Government Bureau of Meteorology, "Weather guidelines for pesticide spraying"; GRDC, "Weather essentials for pesticide application" (2022).
- Crop water: Allen, Pereira, Raes and Smith, FAO Irrigation and Drainage Paper 56, Tables 11 and 12.
- Wheat stages: agropedia, IIT Kanpur, "Irrigation and scheduling in wheat"; ICAR-IIWBR sowing and irrigation advice; Indian Farming (ICAR) on weed competition in wheat.
