# Test report: Krishi Mitra Haryana

Run: 21 November 2026 (IST), on the live site, commit `09fb783`.
Environment: Chromium browser pane, 375 x 812 and 1024 x 768, US network. It cannot play audio to the tester, cannot grant microphone or GPS, and is outside India.

There are no automated tests, lint rules or type checks in the repository. `node --check` (syntax only) passes for all 14 JavaScript files.

## Results

| # | Test | Result | Detail |
|---|---|---|---|
| 1 | PIN search `132117` | Pass | 10 villages listed; map at zoom 14 |
| 2 | Choose village Bairsal | Pass | Map at zoom 16, guide moves to step 2, photo date shown (Jan 2025) |
| 3 | Tap field, pick 2 acres, "See result" | Pass | First result in about 6 s |
| 4 | Draw 4-corner boundary | Pass | 2.39 acres against 2.379 calculated independently |
| 5 | Clear field | Pass | Guide returns to step 1 |
| 6 | Saved field re-checked on opening | Pass | Result appeared without pressing anything |
| 7 | Zoom to 21 on the sharp photo | Pass | No blank tiles |
| 8 | Sharp photo dates, 20 districts | Pass | All returned a date and resolution (see audit) |
| 9 | Sentinel-2 indices for a field | Pass | NDVI, NDMI, NDRE, BSI returned for 4 newest passes, then 13-month history |
| 10 | Cell picture, 5-acre field | Pass | 196 cells, aligned with the boundary |
| 11 | Change detection, 80 acres near Jind | Pass (not ground-checked) | About a quarter "cut", 4 to 11 Nov, consistent with the 3-pass trend |
| 12 | Change detection on bare fields | Pass | "No big change" after the crop-only rule |
| 13 | Landsat reading (direct call) | Pass | 8 Nov, NDVI 0.41, 16 cells, cloud 0 |
| 14 | Sentinel-1 statistics (direct call) | Pass | VV and VH returned for the 16 Nov pass |
| 15 | Copernicus DEM (direct call) | Pass | 255.8 m |
| 16 | SoilGrids | Pass, flaky | One timeout, success on re-run |
| 17 | NASA POWER wetness | Pass | 35% root zone, dated 17 Nov |
| 18 | ISRO land-use point query and layer | Pass | "Agriculture / Crop land" at Karnal test field |
| 19 | Forecast page | Pass | 10 day cards |
| 20 | Advice page | Pass | 6 crops ranked, scenario profits shown |
| 21 | Soil card sample | Pass | 12 values parsed; clear works |
| 22 | Techniques page | Pass | 17 cards, 17 video links (links not opened) |
| 23 | **Mandi live prices** | **Fail** | data.gov.in request timed out; `data/prices.json` is 404; only MSP shown |
| 24 | Read-aloud, every page | Pass (state only) | Browser reported speaking; audio not heard by the tester |
| 25 | Read-aloud fallback | Pass | Silent device simulated; text shown after 4.5 s |
| 26 | Microphone | Not testable | Blocked by the test browser; the "blocked" message appeared |
| 27 | Back arrow on each page | Pass | 6 pages |
| 28 | Browser back button | Pass | Returns to previous page; closes layer panel |
| 29 | English; night theme | Pass | English checked in this run. Night theme checked earlier the same day, before the latest changes. |
| 30 | Sideways scroll at 375 px | Pass | None on any page |
| 31 | Service worker and caches | Pass | Shell cache and 70 tiles in tile cache |
| 32 | Console errors during the run | Pass | None from the app; two 503 answers from an outside service |

## Not tested, and what is needed

| Item | Needed |
|---|---|
| Audio actually heard; Hindi voice present | A real Android phone and a real iPhone |
| Speech input | A browser where the microphone can be allowed |
| GPS | A device that grants location |
| Mandi prices inside India | A phone on an Indian network |
| Print / PDF output | A normal browser print dialog |
| Real Soil Health Card photo | A photo of a real card |
| Harvest detection accuracy | Fields with known harvest dates |
| Automatic update when a new pass arrives | Waiting for the next pass with the app open |
| Each YouTube link | Opening the 17 links |

## Phase 1 acceptance: run 21 November 2026 (IST), commit `6e76ad0`, live site

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Radar reading shown with its date | Pass | "Radar (sees through cloud), 16 Nov 2026: no big change", from passes of 4 and 16 Nov (same flight direction). A field under optical cloud was not available to test on; the radar line itself does not depend on cloud. |
| 2 | Every picture shows satellite, resolution, date, cloud share, quality | Pass | "Sentinel-2B (10 m) · 14 Nov 2026 (7 days ago) · cloud over field 0% · clear image". Sharp photo: "Vantor LG02, 0.34 m, Jan 2025". Quality has two grades (clear, partly cloudy); haze is not graded. |
| 3 | Several fields saved, renamed, reopened, deleted | Pass | Two fields saved; one renamed; one reopened from the list and analysed; delete asks for a second tap. Stored in the browser. Survives reload. |
| 4 | Area in acres, hectares, kanal | Pass | 2.00 acres (killa) · 0.81 hectare · 16.0 kanal. Drawn-boundary area was within 0.5% of an independent calculation in the audit. |
| 5 | Compare two chosen dates | Pass | Picked 5 Oct against 11 Nov near Jind: 61% of the block "possibly cut". |
| 6 | Change shown as possible until confirmed | Pass | "Possible harvest ... This is not confirmed", Yes/No buttons, answer saved with the field and shown afterwards. Caution appears when most land around shows the same on that date (75% in the Jind test). |
| 7 | Licensed sharp photo through the ArcGIS key | Pass | Map tiles load from `ibasemaps-api.arcgis.com` with the key; place search through `geocode-api.arcgis.com`. From another website the key is refused. |
| 8 | No regression | Pass with limits | Search, tap, size, result, voice state, navigation re-checked. Items in "Not tested" below are unchanged. |

## Phase 2 to 4 (first part): run the same day

| Check | Result | Detail |
|---|---|---|
| Land cover from the year | Pass (unvalidated) | "Farm land" for crop fields; built-up, bare, water and all-year-green are separate outcomes (unit tests). |
| Likely crop | Pass (unvalidated) | Karnal test field: "Probably wheat, Rabi 2025-26, confidence low". The curve is a textbook wheat curve, but no one has confirmed the crop. |
| Season hidden by cloud is not guessed | Pass | The same field had a 58-day gap in the 2026 monsoon; the app says so and does not name a kharif crop. Before this rule it wrongly said "cotton". |
| Farmer correction | Pass | Chose wheat for Rabi 2026-27; card shows "Wheat (you told us)"; saved with the field. |
| Soil labelled as estimate | Pass | "Loam (map estimate)" in the short row; a note in the details says which numbers are map, regional or laboratory. |
| Elevation | Pass | 256 m at the test field. |
| Standing-water check | Written, not observed | No waterlogged field was found to test on. |

## Phase 5 and Phase 10: run 21 November 2026 (IST), live site

| Check | Result | Detail |
|---|---|---|
| Reasons on each crop card | Pass | Four plain lines for or against (water, soil, area, MSP), plus a sowing line when late. |
| Sowing calendar | Pass | On 21 November mustard, gram and potato are marked "sowing time ended N days ago" and ranked below wheat and barley. Before this, mustard was the top advice five weeks after its window. |
| Costly crop without MSP | Pass | Onion (about ₹62,500 an acre, bad-year loss shown) no longer tops the list at medium risk; wheat does. At high risk the penalty is not applied. |
| Last crop and irrigation method | Pass | Choosing moong as the last crop adds the "after a pulse" reason and 3 points to non-pulse crops (unit test and live). |
| Facts per crop | Pass | Sowing window, duration, water need, usual yield, general N-P-K dose per acre, varieties. Seed rate is not shown: no verified figure yet. Sowing window text is in English only. |
| Assumptions and no-guarantee note | Pass | Shown above the list. |
| Label check before spraying | Pass | Shown under every precautions list. |
| Field diary | Pass | Added and removed an entry; it survives a reload; a confirmed harvest is written to the diary. |
| Backup file | Written, download not observed | The button creates a JSON file in the browser. The test browser cannot show the download. Loading a backup adds only fields that are not already on the phone. |

## Phase 6 (assistant): run 21 November 2026 (IST), live site

| Check | Result | Detail |
|---|---|---|
| Eight question buttons, Hindi | Pass | Each gave an answer built from the test field's data. Examples: "what to grow" named wheat, then onion, then barley, and listed mustard, gram and potato as past sowing time; "rain" read the 10-day forecast; "harvest" used the crop's duration and asked for the sowing date in the diary. |
| Typed questions, Hindi and English | Pass | "सरसों के लिए मेरा खेत सही है क्या" and "Is my field right for bajra?" picked the right crop and answered. |
| Unknown question | Pass | "ट्रैक्टर कौन सा लूं?" got "not understood yet, tap a question above". |
| Spoken answer | Pass (state only) | The browser reported speaking and the speaker button showed playing. Audio not heard by the tester. |
| Question by microphone | Not testable | Microphone is blocked in the test browser. |
| Mandi question | Pass with a known limit | Says live prices have not loaded and gives the MSP, because prices do not load outside India. |
| Place names are not taken as questions | Pass | Unit tests: "Mandi Dabwali", "बैरसाल करनाल", "132001" are not questions. |
| Young crop wording | Pass | In sowing weeks a thin green cover now reads "crop is small or just coming up", not "crop is weak". |

## Phase 11 (interface): run 27 November 2026 (IST), live site, commit `e9e65ba`

| Check | Result | Detail |
|---|---|---|
| Six sections in the bottom bar | Pass | Field, Crops, Weather, Mandi, My farm, More. No sideways scroll at 375 px. |
| More page | Pass | Soil card scanner, methods and videos, About. Opening one keeps "More" lit; its back arrow returns to More. |
| First visit | Pass | Welcome sheet with language choice and two buttons. "Explain it to me aloud" switched the voice on and speech started. Not shown again afterwards. |
| Assistant from the header | Pass | Opens as a sheet on any page; the phone's back button and the close button both close it and leave the page as it was. |
| My farm page | Pass | Field card with name, place, area in three units, last result and its date; rename, two-tap delete; diary entry added and kept; backup buttons present. |
| Diary feeds the assistant | Pass | With sowing written as 12 Nov and the crop told as wheat, "when to harvest" answered "around 6 April 2027" (12 Nov + 145 days). |
| Saved field opens at once | Pass | The last result was on screen 0.4 s after the app loaded, marked with its date, and was replaced by the fresh result. |
| No network | Pass (simulated) | With every request made to fail, the saved result stayed, with "The internet did not connect. This is the result of ...". Not tried on a real phone in a real dead zone. |
| Sowing dates in Hindi | Pass | Crop cards show the Hindi wording. |

## India and Haryana map, iOS-style interface: run 27 November 2026 (IST), live site, commit `96b6a8a`

Tested in a desktop browser at phone size (375 x 812) and at 1024 x 768. Not tested on a real iPhone or Android phone.

| Check | Result |
|---|---|
| Map opens on the whole of Haryana, clear of the search bar and buttons | Pass (phone and desktop) |
| Map cannot leave India: moved to London, the map came back inside the India box; zoom-out stops at level 5 | Pass |
| Haryana sharp, everything else blurred and dimmed; the cut-out follows pan and zoom | Pass by eye. The blur needs `backdrop-filter`; phones with 2 GB of memory or less get a plain dim veil instead (not tested on such a phone) |
| Veil removed at zoom 13 and above so border fields stay visible | Pass |
| Tap in central Delhi: message "this app works for fields in Haryana", no field made | Pass |
| Full flow in Karnal: tap, 2 acres, result in 6 s with four cards | Pass |
| All six sections open, no sideways scrolling, no console errors | Pass |
| Light and night themes | Pass by eye |
| Search or GPS outside Haryana gives the same message | Code path is the same as the tap; GPS is blocked in the test browser, so not observed |
| Border accuracy | The outline is simplified to about 1 km, so fields within 2.5 km outside it are accepted. A field in a neighbouring state within that strip is therefore also accepted |

## Land check, farmer profile, latest picture, ways back: run 27 November 2026 (IST), live site, commit `949428e` and after

Tested in a desktop browser at phone size (375 x 812). Not tested on a real phone. GPS and sound are blocked in the test browser.

| Check | Result |
|---|---|
| Karnal city centre (29.6857, 76.9905): "This is built-up land, not a field", 98% built, no crop, soil, water or best-crop card; map stays on the photo | Pass |
| Tilyar lake, Rohtak (28.8830, 76.6370): "This is water, not a field", 92% water | Pass |
| Karnal field (29.7235, 76.9512): normal four cards, land check silent | Pass |
| Place east of Karnal where the 2023 map says buildings and the 2021 map says field (29.7235, 76.9860): "two maps disagree", results still shown; the year's greenness reached 0.46, so it is not blocked | Pass |
| Crops page for the built-up place: ranking hidden, reason shown with two buttons | Pass |
| "No, this is my field": advice returns (6 crops), finding stays as a note; "Undo" blocks again | Pass |
| "Choose another place": pin removed, back at step 1 | Pass |
| A blocked place is not kept in My fields | Pass after the fix in `949428e` |
| Time to first result with the land check added | 5 to 6.5 s (was about 6 s) |
| Outline that is partly buildings ("mixed") | Unit test only; no such square was found in a short search |
| First visit: language, then district, then kind of farming; back works at each step and keeps the answer; Continue is disabled until a kind is chosen; "later" skips | Pass |
| Profile saved as `km-profile` with farmer_category, district, language | Pass |
| Seasonal, medium-term and long-term each show their own list on My farm | Pass (all three) |
| Change the kind from My farm and from More; Escape and the close button leave it unchanged | Pass |
| Orchard page: Rewari with limited water puts ber, amla, bael, lasoda, pomegranate, date palm first and marks kinnow and guava "only with assured water"; Karnal with assured water puts kinnow and guava first | Pass |
| Trees page: Rewari assured water "ask locally", limited water "not advised", Yamunanagar assured water "can suit"; young trees with tractor show all four crop groups; grown trees without tractor show only turmeric and ginger | Pass |
| Land on share: owner with 4 acres, grown trees, no tractor gets three cautions and a message; cultivator gets a different message; "Clear my answers" clears | Pass |
| Back from share to trees to My farm | Pass |
| English for all new pages | Pass |
| Map sheet: "Back: search another place", "Remove pin", "Stop" during reading, "Remove this field from my list" (two taps) | Pass (delete tested by code path, same as My farm) |
| "Latest picture" from far out: NASA picture of 26 Nov with its date; zoomed in: Sentinel-2 pass of 24 Nov; the choice is remembered | Pass. The first version used MODIS, which had a black gap over Sirsa that day; changed to VIIRS, whose four tiles had no gap |
| Language and district selection that existed before | Pass (language buttons, district lists on Crops and Weather) |
| Voice reading of the new pages; GPS button on the district step | Not tested (blocked in the test browser) |
| Facts on the orchard, trees and share pages | Taken from the sources listed on each page; not checked by an agronomist or a lawyer |

## Start screens are required: run 27 November 2026 (IST), live site, commit `0e160b7`

Tested in a desktop browser at phone size. Not tested on a real phone; reading the questions aloud could not be heard in the test browser.

| Check | Result |
|---|---|
| First visit: start screens cover the whole window; header, pages and bottom bar are inert; no skip and no close button | Pass |
| Escape and a tap on the screen edge do not close them | Pass |
| Four steps in order (language, district, kind of farming, water); Continue and "Start the app" stay disabled until a choice is made; Back keeps earlier answers | Pass |
| After "Start the app": app opens on My farm, profile saved with all four answers, the water answer is set on the Crops page | Pass |
| Reload after finishing: no start screens | Pass |
| Someone with saved data but no answers: start screens shown again | Pass |
| Shared field link without answers: start screens first, then the field's result on the map page | Pass |
| "Change" on My farm later: ordinary sheet with a close button, app not locked | Pass |

## Ecosystem Phase 1 and reading aloud switched off: run 27 November 2026 (IST), live site, commit `a559731` and after

Tested in a desktop browser at phone size. Not tested on a real phone. The microphone cannot be tested in the test browser.

| Check | Result |
|---|---|
| No speaker button, sound switch or reading bar anywhere; start screen has one Continue button | Pass |
| Year plan: wheat on 2 acres gives cost ₹54,000 and income ₹1,06,740 to ₹1,38,060 (34 to 46 qtl at MSP ₹2,610 plus straw) | Pass, matches hand calculation |
| Own figures (transport ₹3,000, price ₹2,700) change the totals and stay marked as the farmer's | Pass |
| Tomato as a custom crop: nothing estimated, "none" in every estimate cell, income only after the farmer's own yield and price | Pass |
| Planned 3.5 acres in rabi with 3 acres of land: warning shown | Pass |
| Real spending added and removed; sale entered; "real left over" shown; plan survives reload (stored as `km-plan`) | Pass |
| Soil page with no report: says so, shows no-card help with tel:18001801551 | Pass |
| Sample values: marked as a sample, no fertiliser plan, not used by the Crops page | Pass |
| Typed values (pH, N, K): marked "typed by you", 9 missing values listed, report of 2021 gets the old-report warning, kept in the list, cleared and brought back | Pass |
| Crops page: notice when there is no soil report, gone when there is one | Pass |
| Assistant: the sentence from the brief about yellow wheat leaves starts the two questions; Back works; old leaves and whole leaf gives "may be nitrogen, not certain", agrees with the typed report (N low); spots sends the farmer to an expert; no chemical is named; five sources listed | Pass |
| The eight earlier questions still answer (rain tested) | Pass |
| Experience note written, kept, shown as personal experience, removed with two taps | Pass |
| New rows on My farm and More open the right pages | Pass |
| Photo share and WhatsApp send | Not tested (need a phone) |

## Home, knowledge centre and market: run 27 November 2026 (IST), live site, commit `b3d8902`

Tested in a desktop browser at phone size and at 1024 px. Not tested on a real phone. External links were not opened one by one.

| Check | Result |
|---|---|
| App opens on Home; bar has Home, Field, Knowledge, Market, My farm; no sideways scrolling | Pass |
| First visit: the four start screens, then Home with the farmer's kind and district; a long-term farmer gets the tree and land-share tiles first | Pass |
| Field flow from Home: map loads (8 tiles, veil drawn), result in 6 s, and Home then shows the field's condition | Pass |
| A shared field link still opens on the map | Pass by code path (start tab is the map when the link carries a field) |
| KVK page: Rewari shows its own centre; Nuh says ICAR's list has none and gives Rewari, about 39 km; directions, portal and helpline links present | Pass |
| Schemes: 8 shown, Haryana filter leaves 5, each with benefit, who, how, link, source and check date | Pass |
| Institutes: 6 with official sites, and the note on why single experts are not listed | Pass |
| Find the right help: 8 problems; "water is short" gives two pages to open, the Bawal station, two schemes, the district KVK and the helpline; its button opens the water-saving methods | Pass |
| Sell my crop: mustard 12 quintals at ₹5,500 shows the MSP ₹6,613 and warns that the price asked is below it; offer text built; draft kept | Pass. No mandi price came back (the price service does not answer from outside India) |
| Sales and payments: three sales; overdue by 3 and 10 days and due in 5 days shown; marking one paid today gives "paid late, 3 days"; totals ₹30,000 received, ₹70,000 pending, ₹50,000 overdue; the buyer's own record line; the overdue row appears on Home | Pass |
| Transport and storage: fruit and vegetables gives the cold-chain text and four map searches for the district | Pass |
| FPO page opens with the finding steps and the questions to ask | Pass |
| Older pages (Crops, Weather, Mandi prices, soil, methods, year plan, forum, orchard, land share) still open from Home and from the two centres | Pass |

## Shared forum and marketplace board on Supabase: run 27 November 2026 (IST), live site, commit `4d9a98e`

Server: a Supabase project on the free tier. The website holds only its public address and publishable key. Tables and rules come from `supabase/schema.sql`.

| Check | Result |
|---|---|
| `supabase/schema.sql` on a local Postgres (PGlite), run twice | Pass: no error on the first or the second run |
| Same rules on the local Postgres: public insert stored as pending, public cannot read pending rows, the status column or the admins table; admin reads and approves; a signed-in non-admin sees and changes nothing; sixth post in a day from one device refused; bad phone number refused | Pass |
| Before the tables existed, the live forum and board said "not open yet" instead of an internet error | Pass |
| Live project: public key reads `posts` and `listings` (empty lists) | Pass |
| Live project: public key refused on the status and device columns, on `admins`, on reading `reports`, on update and on delete; a post sent as already approved, or as an expert's, refused | Pass (all 401) |
| Live site: experience written on the forum page and sent | Pass: "Sent. Other farmers will see it after it is checked."; the public feed stayed empty |
| Live site: board entry with a 5-digit number, then without the consent tick, then complete | Pass: stopped twice with the right message, then sent; the public list stayed empty |
| Owner's page (`#admin`) shows the sign-in form | Pass |
| Owner signs in on `#admin`, sees the two waiting test entries and approves them | Pass: done by the owner; both rows then came back to the public key (read from outside, not signed in) |
| Owner's page, second version (commit after `4d9a98e`): Waiting, Shown to everyone and Rejected views; hide, show again, mark and unmark as checked or expert; delete on the second tap | Button rules covered by unit tests. **On the live page: not tested by me** (needs the owner's sign-in); the owner is asked to hide and delete the two test entries |
| A report from the public reaches the owner; reject from the waiting list | **Not tested** |
| New sign-ups on the project | Off (read from the project's public settings) |

## Automated tests
`npm test` runs 58 unit tests (the newer ones cover the forum and board input rules, the query strings, and a guard that no secret key is ever in `config.js`; the older ones cover the KVK list and nearest-centre rule, directory completeness, payment status and ledger totals, year-plan arithmetic, stored plan, yellow-leaf reading, start-screen completeness, land check on live readings, fruit order, poplar fit, crops under poplar, land-sharing cautions, stored profile, Haryana outline and border rule, change classes, picture frame, radar comparison, spoken PIN codes, speech chunking, season logic, crop reading on real and synthetic curves, crop ranking, rotation, sowing calendar, question understanding in Hindi and English. `npm run check` runs a syntax check and blocks the regex feature that broke older iPhones. Both run on every push in GitHub Actions and passed on commit `4d9a98e`.


## Whole-app check, 1 December 2026

Every page (26) was opened in a phone-sized browser (390 and 360 px wide) and at desktop width (1280 px), in Hindi and English, in light and dark mode, with these checks on each: script errors, missing icons, empty titles, the words undefined/NaN/null in the text, sideways overflow, buttons without a label, and tap targets under 30 px. Then 23 farmer journeys were run end to end.

| Check | Result |
|---|---|
| Script errors on any page, any language, theme or width | None |
| Missing icons, broken links between pages, empty titles | None |
| Onboarding: four questions, profile saved, app opens | Pass |
| Ask sheet: opens, answers, closes with the phone's back button | Pass |
| Back stack: Home, Knowledge, Methods, method sheet, back, back | Pass |
| Methods: search, category filter, step-by-step guide, mark learned | Pass |
| Sales ledger: add a sale, stored on the phone, overdue shown on Home | Pass |
| Year plan: add a crop with its cost | Pass |
| Soil card: sample card gives a fertiliser plan | Pass |
| Sell my crop: offer text prepared | Pass |
| Language switch, dark mode, voice button hidden | Pass |

Faults found and fixed in this check:
- **Crop calendar cut off on phones.** Only January to July showed, so the October and November sowing of rabi crops was hidden. All twelve months now fit on a 360 px screen, and sowing is shown in blue so it no longer looks like growing.
- **Technical error text shown to farmers.** With no internet the weather page read "लोड नहीं हो सका: Failed to fetch". Place search, the soil map line, the forecast and the soil card scanner now say in plain words what happened and what to do; the technical message goes to the browser console only.
- **Picture strip wider than its card** on the KVK page and the problem page. It now runs edge to edge inside the card.
- **Start screens could be dragged down** and snapped back, though they cannot be closed. Drag-to-close now applies only to sheets that can close.

Not testable here: the live map tiles, satellite readings, mandi prices and weather (the test machine has no access to those services), and real-phone touch feel.

## Methods library expanded, 1 December 2026

The methods library grew from 17 to 49 methods in 11 topics (`docs/js/techniques_more.js`): natural farming, vermicompost, compost, biofertilisers, Trichoderma, irrigation at critical stages, farm ponds, mulching, intercropping, pulses in the rotation, soil sampling, straw baling, bio-decomposer, solar pumps, custom hiring, safe spraying, integrated farming, year-round fodder, dairy care, beekeeping, fish on salty land, mushrooms, harvest timing, home storage, grading, value addition, weather advisories, heat and frost protection, agroforestry, polyhouses, nutrition gardens and the Kisan Credit Card.

Checked: every method has matching Hindi and English text, benefit and step lists of equal length, a valid category, and only crop ids that exist in `crops.js`; no ids repeat. Support amounts are given only for natural/organic farming, solar pumps, crop residue machines and custom hiring centres, and beekeeping, with their sources in `MORE_SOURCES`. No pesticide is named and no dose is given. The whole-app check (26 pages, both languages, both themes, phone and desktop) and the 23 farmer journeys pass.

## My sown crops, 1 December 2026

New page for a crop already sown and everything put into it. 9 unit tests (`tests/sown.test.mjs`: days, stage, harvest date, kilograms per bag, N–P–K from urea and DAP, MRP suggestion, spending, a full wheat season with harvest, cleaning stored data) and a 12-step journey in a phone browser: the row on My farm opens the page; an empty page shows the form; wheat saved with variety, date, 2 acres and seed cost; day 21 and the "growing" stage shown; MRP hint ₹2,700 for 2 bags of DAP; DAP, urea and an irrigation added; total ₹7,440 and ₹3,720 per acre; nutrient bars against the general dose; harvest of 40 quintals at ₹2,600 moves it to past crops with income ₹1,04,000; record kept on the phone; Home tile present; no script errors. The whole-app check now covers 27 pages and passes.

## Methods used and next-season suggestions, 1 December 2026

3 new unit tests (`tests/sown.test.mjs`, 70 in total): methods are combined from crop records and the farm list; a paddy record with high urea, three sprays, ten irrigations and a loss, followed by wheat, in a stressed district with no soil card, gives DSR-free suggestions that include AWD, Happy Seeder, leaf colour chart, IPM, drip, FPO, summer moong, Mera Pani Meri Virasat and soil testing, with no repeats and district-only picks ranked last; with no records only the district picks remain.

Phone-browser journey (14 checks, all pass): the suggestions section shows six methods, record-based ones first; "I already do this" removes it, saves it and lists it under "Methods you use"; the wheat card offers wheat methods and saves a tapped one on the record, staying open; "See how" opens the method page and its "I use this method" button marks it; the methods page shows the "You use this" badge; Hindi heading present; nothing scrolls sideways; no script errors. The earlier sown-crops journey (12 checks) and the 23 farmer journeys still pass.

The whole-app check was tightened: it no longer counts drawing lines clipped inside a picture as overflow, or a checkbox as a small target when its whole label is the tap area. With that, it found one real fault, now fixed: the consent checkbox on the buyer board was a short tap target on tablets. All 27 pages pass in both languages, both themes, at 360, 390 and 768 px.

## Orbit look (SpaceX style), 1 December 2026

The whole app moved to a new design layer (end of `docs/css/style.css`) and a new Home hero. Checked after the change: 70 unit tests; the 23 farmer journeys (the theme check now expects the app to start dark and switch to light); the sown-crops journey (12 checks) and the methods-and-suggestions journey (14 checks); the whole-app check on all 27 pages at 320, 360, 390, 768 and 1280 px, in Hindi and English, dark and light. All pass.

Faults found and fixed during the change: capital letters with wide spacing made some buttons on the year plan and KVK pages wider than a 360 px screen (buttons now wrap their label); the full-width Home picture was 3 px too wide on a 320 px screen (now sized to the window). The Home picture itself could not be loaded on the test machine (no access to Wikimedia), so the offline dark gradient is what the screenshots show.

## Name, logo, photographs, motion and the newest 30 m satellite passes, 2 December 2026

- **Name:** typed on the first start screen, kept when the language is switched, saved in the profile; Home reads "NAMASTE / SAHIL". Unit tests for the name cleaner (English and Hindi kept, markup and digits dropped, 30 characters at most).
- **Logo:** the supplied artwork already had a clear background (every pixel black, shape in the alpha channel), so it is drawn through that shape in the text colour. Fixed during the check: the shine animation had left part of the logo invisible.
- **Photographs:** unit tests check every hero picture has a Commons page, licence and author, that copies stop at standard widths no wider than the original, and the exact thumbnail address. In a phone-sized browser (3x screen) the 1,920 px copy was chosen; on a 2,560 px screen the 3,840 px one. Only the shown and the next picture were fetched; the slide and its credit changed after 7 seconds; the Knowledge banner photo faded in; the About page credits all five photographers. The test machine cannot reach Wikimedia, so plain stand-in pictures were served in their place to check the mechanics; the real photographs load on phones.
- **Map:** zoomed in with "Latest picture", the map asked NASA for HLS tiles from both Sentinel-2 (S30) and Landsat (L30) for the four days ending two days back, stacked newest on top; unit test for the dates and tile address. The test machine cannot reach NASA, so the pictures themselves were not seen here.
- **Everything else:** 74 unit tests; 23 farmer journeys; sown crops (12 checks); methods and suggestions (14 checks); the whole-app check on all 27 pages at 320, 360, 390, 768 and 1280 px, Hindi and English, dark and light: all pass. The whole-app check now skips the inside of clipped photo frames, whose slowly zooming pictures are larger than their frame by design.

## Picture icons, 2 December 2026

37 new picture icons on all tiles, list rows and method topic tiles; checked on a contact sheet at 64 and 34 px, then in the app in Hindi and English, dark and light. Found and fixed: the soft fill inside each picture did not show (page styles do not reach inside reused SVG symbols, so the fill is now written into the drawing), and an older rule painted every tile icon grey. Knowledge and Market showed two photos stacked (page header and old banner); the banner is now hidden when the header photo is there. 74 unit tests, 23 farmer journeys, sown crops (12), methods (14) and the whole-app check on 27 pages at 320 to 1280 px all pass.

## Home slideshow: four pictures, 3.5 seconds, 2 December 2026

The first picture was removed at your request; four remain, starting with Sirsa, Haryana. In the browser the slides went 1, 2, 3, 4 and back to 1, changing every 3.5 seconds, with four progress lines. Unit tests, farmer journeys and the whole-app check pass.

## Driving logo, 2 December 2026

Frames captured at 0.6, 1.1, 1.7, 2.4 and 3.6 seconds on Home: the tractor enters from the right, furrows appear behind it, and it parks in place; the finished logo matches the artwork. The first start screen was checked in dark and light: the old white plate made the white logo invisible there; it now sits on a dark frosted panel (black logo on a white frosted panel in light). Unit tests, farmer journeys, sown crops and the whole-app check pass; the whole-app check skips the moving logo, which starts outside the picture on purpose.

## Two top panels, reset, sharper map photo, 2 December 2026

- **Bug from the Safari screenshot:** the logo at the top showed as a blank white square. An old rule still painted the white plate of the earlier logo behind the new white logo. The logo now lives in the new black panel, where no old rule reaches it.
- **Top panels:** frames every 0.5 s: the tractor enters at the right edge of the black panel, lays furrows from right to left, and parks in the logo; panel 2 shows Krishi Mitra and the buttons. Checked on phone (dark, Hindi light) and desktop (light); found and fixed: in the light theme the logo in the black panel was drawn black.
- **Reset:** confirmation shown; Cancel deletes nothing; Yes deletes the profile, crops, methods and settings, clears the offline copy, and the first screen (with the name field) opens again; the app then writes only its defaults (dark screen, voice off).
- **Map photo:** on a 2x screen the photo was fetched one level deeper at every zoom (8-18 instead of 7-18). With Esri's tile map answering "zoom-19 photos exist" (faked on the test machine, which cannot reach Esri), the map allowed zoom 19 and fetched those photos, on 1x and 2x screens; with "missing", it stopped at 18.
- 74 unit tests, 23 farmer journeys, sown crops, methods, HLS map and the whole-app check (27 pages, 320 to 1280 px, Hindi and English, dark and light) pass. Safari itself cannot be run here; the layout uses only features Safari supports.

## Bigger app name, 2 December 2026

"Krishi Mitra" in panel 2 is now large and bold (condensed bold capitals in English, heavy Anek in Hindi), checked at 320, 390 and 1280 px in both languages: it fits beside the buttons and nothing scrolls sideways. Tests and the whole-app check pass.

## Crops and birds in the top panel, 2 December 2026

Frames every 0.1 s for 8 s on a phone: the tractor ploughs from right to left; the crops sprout from the right end first and reach full height about 6 s after opening; three birds cross the panel, flapping, from about 5 s and every 16 s after. Checked on a phone (30 plants) and on a 1280 px desktop (a full row across the panel). Unit tests, farmer journeys and the whole-app check pass.

## The panel's farm shows real things, 2 December 2026

7 unit tests (`tests/scene.test.mjs`, 81 in total): the farmer's growing crop at its stage (wheat sown 10 Nov is day 21, "Growing"); harvested and future records skipped, newest growing one used; Haryana's usual crop for the month when nothing is recorded; plant height, ears and ripe colour by stage; time of day in India Standard Time (02:30 night, 06:15 dawn, 12:00 day with the sun at the middle, 18:15 dusk); rain only when the forecast says so (6 mm at 80 % yes; 2 mm at 30 % no), fog, clouds; every crop has a shape.

In the browser, six scenes with the clock and the forecast set by the test: noon, clear, no record (Rabi season wheat, 22°, sun); night, rain, my wheat day 21 (moon, stars, rain, short shoots); dawn, cloud, wheat at day 149 in Hindi (ripe straw-coloured ears, "कटाई का समय"); dusk, my paddy day 61 (flowering panicles); my mustard (flowers); my maize in fog (tall stalks, tassels and cobs). Found and fixed: birds and the sun could pass over the label text; the label now has a dark backing and sits above them. Farmer journeys, sown crops, methods and the whole-app check pass.

## Field work features from the app review, 2 December 2026

6 unit tests (`tests/fieldwork.test.mjs`, 87 in total): spray hours (dark, rain within 4 hours, too windy, too hot rule an hour out; calm is only "possible"); windows of 2 hours or more, falling back to "possible" ones; the FAO-56 Kc curve for wheat (0.3 at start, 0.725 in development, 1.15 mid-season, back to 0.3); water balance since the last irrigation (6 days x 0.3 x 2 mm = 4 mm, 5 mm rain) and since sowing; this week for wheat (day 21 first irrigation, 30 weed control, 42 second irrigation; no doses in any task).

Browser, with a forecast set by the test (07:00 in Haryana, rain at 1 pm, wind 22 km/h at 4-5 pm): windows "Today 7 am-10 am", "Today 2 pm-4 pm", "Tomorrow 7 am-6 pm"; 48 hour cells; Home shows "Next good time: Today 7 am-10 am"; a wheat crop sown 11 Nov with an irrigation on 20 Nov shows the first irrigation at crown root initiation this week, weed control next, 8 mm used in 12 days and 6 mm rain; the Sell page lists the three MSP steps with e-Kharid.

Found and fixed: forecast and warning dates were one day early on phones in time zones west of India (checked with the browser set to New York and to India: both now show Wed, 2 Dec), and month checks on plain dates used the phone's time zone.

All earlier journeys and the whole-app check pass.
