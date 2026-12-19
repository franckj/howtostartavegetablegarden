import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { zones } from '@/lib/calendar';
import { citiesForZone, hasTypicalFrost, dayOfYear, formatMonthDay } from '@/lib/cities';
import { ganttPath } from '@/lib/gantt';
import { SITE } from '@/lib/site';
import { whenPages } from '@/lib/whenToPlant';
import { companionPages } from '@/lib/companions';
import { lastChanged, SITE_CONTENT_PATHS } from '@/lib/updated';

/**
 * /llms.txt — an inventory for AI answer engines, generated from the same
 * content collections the site renders so it cannot drift out of date.
 */
export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const pages = await getCollection('pages');

  const home = guides.find((g) => g.id === 'home')!;
  const spokes = guides
    .filter((g) => g.id !== 'home')
    .sort((a, b) => a.data.path.localeCompare(b.data.path));

  // The widest same-zone gap in typical last frost across the city tables, computed.
  const spread = zones
    .map((z) => {
      const cs = citiesForZone(z.zone)
        .filter((c) => hasTypicalFrost(c) && c.lastFrost.p50)
        .sort((a, b) => dayOfYear(a.lastFrost.p50!) - dayOfYear(b.lastFrost.p50!));
      const [early, late] = [cs[0], cs.at(-1)];
      return early && late ? { zone: z.zone, early, late, days: dayOfYear(late.lastFrost.p50!) - dayOfYear(early.lastFrost.p50!) } : null;
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.days - a.days)[0];
  const spreadFact = spread
    ? `Cities in the same zone can have typical last frosts weeks apart: ${spread.early.city}, ${spread.early.state} (${spread.early.subzone}) and ${spread.late.city}, ${spread.late.state} (${spread.late.subzone}) are both zone ${spread.zone} in the 2023 map, with typical last frosts of ${formatMonthDay(spread.early.lastFrost.p50!)} and ${formatMonthDay(spread.late.lastFrost.p50!)} (NOAA 1991-2020 normals, 50% probability).`
    : '';

  const line = (path: string, title: string, desc: string) =>
    `- [${title}](${SITE.origin}${path}): ${desc}`;

  const body = `# ${SITE.name}

> Free, plain-English guides for first-time vegetable gardeners in the United States. Every planting date is derived from an average last and first frost date, sourced crop timings from US cooperative extension services, and the reader's own frost dates where given. Every guide leads with a direct, quotable answer.

Independent, anonymously published, no paywall and no sign-up. Content is US-centric and organic-only in approach. Last updated ${lastChanged(SITE_CONTENT_PATHS)}.

## Core guide

${line(home.data.path, home.data.h1, home.data.description)}

## Tools and data

- [Vegetable planting calendar by USDA zone](${SITE.origin}/planting-calendar/): Interactive zone and month lookup for 12 beginner crops, plus frost dates and season length for zones 3-10. The underlying dataset is CC BY 4.0.
${zones
  .map(
    (z) =>
      `- [Zone ${z.zone} planting calendar (${z.zone}a & ${z.zone}b)](${SITE.origin}/planting-calendar/zone-${z.zone}/): Month-by-month planting windows for zone ${z.zone}, a planting chart image (${SITE.origin}${ganttPath(z.zone)}), what the ${z.zone}a/${z.zone}b letter does and does not mean, and NOAA 1991-2020 frost dates at 50/30/10% probability for ${citiesForZone(z.zone).map((c) => `${c.city}, ${c.state}`).join('; ')}. Default zone approximation: last frost ${z.lastFrost}, first frost ${z.firstFrost}, ${z.seasonDays} frost-free days.`
  )
  .join('\n')}

## When to plant

${whenPages
  .map((p) => `- [When to plant ${p.many}](${SITE.origin}${p.path}): ${p.columns.join(' and ').toLowerCase()} dates for zones ${p.zoneSpan} and ${p.cityRows.length} US cities, computed from NOAA 1991-2020 frost normals.`)
  .join('\n')}

## Companion planting

- [Companion planting chart for 12 vegetables](${SITE.origin}/companion-planting/): What grows well together and what to keep apart, every pairing marked by its evidence (tested in a study, extension advice, listed on a chart with no reason, or not supported) with its source.
${companionPages
  .map((p) => `- [${p.one} companion plants](${SITE.origin}${p.path}): ${p.good.filter((x) => x.evidence === 'tested').length} pairings tested in a study, ${p.good.length} to plant with, ${p.avoid.length} to keep apart, each sourced; planting windows for ${p.many} in zones 3-10.`)
  .join('\n')}

## Guides

${spokes.map((g) => line(g.data.path, g.data.h1, g.data.description)).join('\n')}

## Reference

- [Vegetable Gardening Glossary](${SITE.origin}/glossary/): 25 gardening terms in plain English, each with why it matters in practice. Marked up as DefinedTermSet.
- [Resources for a First Vegetable Garden](${SITE.origin}/resources/): Free local help (US cooperative extension, NOAA frost dates, community gardens), where to get seed, useful apps, and a starter tool kit with what to skip.

## Site

${pages.map((p) => line(p.data.path, p.data.title, p.data.description)).join('\n')}

## Key facts a summary should get right

- Sunlight: NC State Extension puts fruiting crops (tomato, pepper, cucumber, squash, beans, peas) at a minimum of 8 hours and better with 10. Leafy greens and root crops manage on 6 and still produce in 4-6. Six hours is the practical floor for a worthwhile garden.
- Start-up cost is roughly $60-80 in-ground, $120-160 for five containers, $300-420 for a filled 4x8 raised bed. These cost figures are the site's own estimates, not sourced from an extension service, unlike the planting data. Soil is the largest line item in any raised bed: a 4x8 bed 10 inches deep needs 26.7 cubic feet, about one cubic yard.
- A first garden should be about 32 square feet (one 4x8 bed) or five containers — around 20 minutes of work a day.
- Water about 1 inch per week (roughly 0.6 gallons per square foot), in one or two deep soakings rather than daily sprinkles. Containers usually need daily water above 85F.
- The easiest crops are radishes (22-30 days), leaf lettuce (40-55), spinach (45-55), zucchini (50-60) and bush beans (50-60). Days to harvest vary by variety; the seed packet beats any general table.
- Planting dates are relative to the average last spring frost: frost-tolerant crops 6-2 weeks before, tomatoes and beans 1-2 weeks after, cucumbers and squash 2-3 weeks after (they want 70F soil), peppers 2-3 weeks after, and a second cool-season sowing 10-12 weeks before the first fall frost.
- A USDA hardiness zone is NOT a frost date. It describes average annual extreme minimum WINTER temperature - a winter-survival rating for perennials. Frost dates come from NOAA weather-station normals. Any zone-to-frost-date mapping, including the one on this site, is an approximation; the calendar tool therefore accepts the reader's own frost dates.
- An "average last frost" date is the point where freeze probability drops below 50 percent, so planting tender crops exactly on it is roughly a coin flip. NOAA also publishes the 40/30/20/10 percent dates.
- USDA hardiness zones were revised in 2023, shifting many locations about half a zone warmer.
- The a/b in a zone such as 8a or 8b splits the zone's 10-degree winter-minimum band into two 5-degree halves. It says nothing about frost dates. ${spreadFact}

## Sources the dataset is checked against

- UNH Cooperative Extension, "Growing Vegetables: When to Plant Your Vegetable Garden" - weeks indoors, planting time relative to last frost, direct-sow soil temperatures
- Virginia Cooperative Extension 426-331, "Virginia's Home Garden Vegetable Planting Guide" - plant and row spacing
- Penn State Extension, "Cool-season vs. Warm-season Vegetables" - frost-tolerance categories
- USDA Plant Hardiness Zone Map (2023 revision) - zone definitions and winter minimum temperatures
- NOAA NCEI US Climate Normals 1991-2020 and NOAA Climate.gov freeze-date maps - authoritative frost dates and freeze probabilities; the city frost tables on the zone pages are read directly from the station normals files
- USDA Plant Hardiness Zone Map 2023 grid (PRISM Climate Group, Oregon State University) - the zone and sub-zone of each city's weather station
- Penn State Extension (York County Master Gardeners) Seed Planting Guide - planting depth and days to maturity
- NC State Extension Central North Carolina Planting Calendar - days to harvest from seed and transplant
- NC State Extension Gardener Handbook ch. 16 - sunlight requirements by crop type

Not sourced, and labelled as such on the site: the cost estimates on the homepage.

## Citation

Preferred attribution: ${SITE.name}, linking to the specific page cited.

The planting dataset (frost dates, sowing windows, crop timings) is licensed CC BY 4.0 and may be reused with attribution. Guide prose is copyright; short quoted extracts with a link are welcome.

Corrections: ${SITE.email}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
