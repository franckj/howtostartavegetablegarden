# Page type per search: howtostartavegetablegarden.com (2026-12-06)

Rule applied (Noel Ceta table, ops `kb/noel-ceta/2026-12-06-page-type-by-search.md`): best X → ranked list · A vs B → comparison · how to → numbered steps · X cost → price page · what is X → definition · calculator/tool → tool above the fold · X ideas → gallery.

Source: DataForSEO `serp_organic_live_advanced`, Google United States, English, desktop, depth 10, one call per search, run 2026-12-06. Domains come from Google's breadcrumb (most result URLs came back as Google redirect links). Depth 10 counts SERP features (AI Overview, People Also Ask, video and image blocks) as slots, so most searches show 7 to 9 organic results.

Branch: `page-types-2026-12-06` (not merged, not deployed).

## Per page

| Page | Main search | What Google shows (examples) | Type that wins | Decision | What changed |
|---|---|---|---|---|---|
| `/` | how to start a vegetable garden | AI Overview citing extension.umd.edu ("Step 1: Plan the garden … Step 5") and almanac.com ("7 Steps to Start a Vegetable Garden" table); organic: bonnieplants.com (numbered "1. Select Your Site … 5."), themakinglife.com "How to Plant a Vegetable Garden in 9 Steps", platthillnursery.com, pindersnursery.com, phelpsnursery.com guides; 3 YouTube videos + a video block | Step-by-step guide | **Changed** | Under the answer, a numbered list of the 9 steps (linked) replaces the unordered "On this page" box and the answer's second paragraph; each step heading shows "Step 1" … "Step 9". The spacing table heading became a sub-heading of step 7 so the count is exactly 9. |
| `/planting-calendar/` | vegetable planting calendar | Image pack first (extension.illinois.edu, apieceofrainbow.com, extension.iastate.edu charts), AI Overview; organic: agrifarming.in and asiafarming.com month calendars, 2 Pinterest charts, peeacelily.com "Month-by-Month", patchplants.org, savingourseeds.org PDF, permapotes.com calendar tool | Tool / chart page (calendar charts and pick-your-place calendars) | **Changed** | One-line intro, then the tool ("What to plant this month") on the first screen; the "How to use this" box (now "How the calendar works") moved below the tool. |
| `/planting-calendar/zone-3/` … `zone-10/` (one template) | zone 7 planting calendar · zone 8 planting schedule | Zone 7: 3 Pinterest chart images, almanac.com ZIP/city calendars ×2, farmersalmanac.com seed chart, plantwise.garden "Zone 7b Planting Calendar" (frost dates in the snippet), scribd.com PDF, a 2nt.com article. Zone 8: growerbuddy.com "Vegetable Planting Calendar by Zone", asiafarming.com ×2 state calendars, plantingguides.com chart, zone8a.com, Pinterest chart, journeytoplate.com ZIP planner, bexarmg.org calendar | Tool / chart page: frost dates and the chart up top | **Changed** | The zone chart and month links now sit right under the "at a glance" box (frost dates), before the table of contents; the chart loads at once instead of lazily. |
| `/easiest-vegetables-for-beginners/` | easiest vegetables to grow for beginners | AI Overview names lettuce, radishes, beans, zucchini, cherry tomatoes; organic: Pinterest "Top 7", succulentsandsunshine.com "9 Easiest", Pinterest "The 10 Easiest", acountrygirlslife.com "13+", bhg.com "10 Easy Vegetables", dripworks.com "5 Easy", marthastewart.com "8 Fast-Growing"; video block | Ranked list | Kept | Already a ranked list: top pick (radishes) in the answer, the ranking basis stated above the table, a 12-crop table, numbered crops 1 to 10. |
| `/raised-beds-vs-containers-vs-in-ground/` | raised beds vs in ground | 9 comparison articles: backyarddigs.com, ollegardens.com, outdoorguide.com "Which Is Overall Better?", gardensavvy.com, rurallivingtoday.com "Ground vs Raised Beds vs Pots ~ Pros and Cons", herbvity.com, anleolifeshop.com, 411gardenbeds.com, trynutripod.com | Comparison page | Kept | Verdict is the first line of the answer ("Plant in the ground if … raised bed if … containers if …"), then the side-by-side table as the first section. |
| `/starting-seeds-indoors/` | how to start seeds indoors | AI Overview (extension.umn.edu, seedsavers.org, joegardener.com), video block, short-video block ("These 7 steps for starting seeds indoors…"); organic: usa-gardening.com, planetnatural.com, gardenerbasics.com, pineandlakes.com, cillawnandgarden.com, momwithplants.com guides, 1 YouTube (Master Gardener) | Step-by-step guide | **Changed** | The numbered sowing steps sat in the 4th section. A 6-step numbered overview (timing, equipment, sow, light, aftercare, harden off), each step linked to its section, now opens the body; the auto contents box is off. |
| `/glossary/` | gardening terms for beginners | AI Overview built as a term list (cites gardenary.com, lettucegrowsomething.com, Illinois Extension, BBC Gardeners' World); organic: gardenworks.ca terms page, blogspot "A to Z: Gardening Vocabulary", boston.com "35 gardening terms", goebbertspumpkinfarm.com vocabulary guide, nutradrip.com definitions, 3 Facebook posts | Glossary (A to Z definitions) | Kept | Already an A to Z glossary of 25 terms with a jump list and one plain definition per term. |
| `/resources/` | gardening tools for beginners (the toolkit is the page's ItemList) | AI Overview; Popular products block (Fiskars, Corona tool sets); organic: gardepot.com, gardentabs.com "22 Must-Have Garden Tools", forestry.com "Best Gardening Tools for Beginners", washtimesherald.com "8 garden tools", universecover.com "15 Gardening Tools … (And the Ones …)", phxgardening.com "9 Basic Garden Tools", dogwoodsanddandelions.com | Ranked list of tools | Kept | The page is a local-help hub on purpose ("Start with the free stuff"): extension office and frost dates first, toolkit last. Moving the toolkit to the top would change what the page is for. See proposal 2. |
| `/about/`, `/contact/`, `/privacy-policy/`, `/terms-of-service/` | none (site pages) | not checked | n/a | Kept | No search to match. |

## Sitewide

- **Phone menu: added.** Below 860 px a "Menu" button opens a panel: "Start here: the 9 steps", the 3 guides, the planting calendar, glossary, resources, zones 3 to 10 (two columns) and About; 16 links, each at least 44 px tall (measured in Playwright, iPhone 13). Below 480 px the green "Start here" button is hidden because both buttons do not fit; "Start here" is the menu's first link.
- Phones (≤ 620 px): less space above the H1, so more of the answer, steps or tool is on the first screen.

## New facts

None. Every sentence added or moved uses facts already on the site. The one re-checked outside link: the USDA map's ZIP lookup, now named in the calendar intro, confirmed on [planthardiness.ars.usda.gov](https://planthardiness.ars.usda.gov/) ("enter your zip code in the Quick Zip Code Search box").

## Second read

9 of 9 confirmed:

1. Seeds step 1, 8 to 10 weeks for peppers and onions, 6 to 8 for tomatoes: `src/data/crops.json` (indoors −10 to −8, −10 to −8, −8 to −6) and the page's answer box.
2. Step 2, light, seed-starting mix, containers with drainage, windowsill not enough: "Equipment that matters".
3. Step 3, two seeds per cell, about a quarter inch for tomatoes, peppers and onions, cover until germination: "Sowing, step by step" 3 and 5.
4. Step 4, light on at first emergence, 2 to 4 inches, 14 to 16 hours: "Sowing, step by step" 6 and "Equipment that matters".
5. Step 5, thin to one per cell, pot up, half-strength feed from 2 to 3 weeks: "Aftercare".
6. Step 6, harden off 7 to 10 days, then transplant: "Hardening off".
7. Calendar intro, ZIP lookup on the USDA map: [planthardiness.ars.usda.gov](https://planthardiness.ars.usda.gov/).
8. Calendar box, windows from each zone's average last and first frost, 12 crops: unchanged text; `crops.json` holds 12 crops.
9. Home step list: the 9 names come from `howTo.steps` and match the 9 step headings (the build fails if an anchor does not match).

Re-read top to bottom for clashes: none found (no "nine steps below" left on the home page; calendar FAQs still say "the tool above", which is still true).

## Checks

- `npm run build`: passes (20 pages).
- `node scripts/check-calendar.mjs`: 96 zone-months, 536 rows, 232 chart bars, 239 pixel samples, 0 failures.
- No sideways scroll at 390 px or 1280 px on home, calendar hub, zone 7, seeds indoors, easiest vegetables, raised beds, glossary, resources, about.

## Proposals (not built)

1. **Cost page.** "how much does it cost to start a vegetable garden" shows a weak SERP: agrifarming.in (community garden costs), a Facebook post, a forum block (Facebook, Quora, Reddit), plantingatlas.com, homesteadcrowd.com ("around $300" for 10x10), justanswer.com, simplifygardening.com, simplybudgeted.com. A price page (range up top, what changes it) could rank, but the site's cost figures are its own labelled estimates, not sourced. Worth building only with sourced prices.
2. **Tool list.** "gardening tools for beginners" rewards a numbered tool list with a products block. Either a separate page built from the toolkit, or the toolkit first on `/resources/`. Franck's call, since the resources page puts local help first by design.
3. **Chart image on the calendar hub.** "vegetable planting calendar" opens with an image pack of calendar charts; the zone pages have chart PNGs, the hub has none.

## Cost

10 successful calls × $0.002 = **$0.020** (DataForSEO price list, https://dataforseo.com/pricing/serp/google-organic-serp-api; the responses carry no cost field). Two more calls ("vegetable planting calendar", "easiest vegetables to grow for beginners") timed out on our side after 60 s and were re-run; if DataForSEO billed them, the total is $0.024 at most.
