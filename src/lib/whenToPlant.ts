import { crops, zones, cropWindows, formatDay, type Crop, type CropAction, type WindowEntry, type Zone } from '@/lib/calendar';
import { cities, hasTypicalFrost, dayOfYear, toolLink, type City } from '@/lib/cities';
import moreData from '@/data/more-crops.json';

/**
 * "When to plant X" pages. Every date is computed from a crop's actions and a pair
 * of frost dates (a zone's defaults or a city's NOAA normals), through the same
 * cropWindows() the calendar uses, so the pages can never disagree with the zone
 * calendars.
 *
 * Two kinds of crop:
 * - the 12 calendar crops (crops.json), one rule for every zone;
 * - crops that are only on these pages (more-crops.json: potatoes, garlic,
 *   strawberries). They can carry a different rule per zone range, each rule with
 *   its own source and quote, and a harvest note in words where days-to-harvest
 *   would mislead (garlic over winter, strawberries the next year).
 */
export interface Rule {
  zones: [number, number];
  actions: CropAction[];
  note?: string;
  source_name: string;
  url: string;
  quote: string;
}

export interface MoreCrop extends Omit<Crop, 'actions' | 'fallSow' | 'succession' | 'difficulty' | 'why' | 'minSoilTempF'> {
  minSoilTempF: number | null;
  one: string;
  many: string;
  pageSlug: string;
  rules: Rule[];
  /** Replaces the computed harvest dates when set. */
  harvestNote?: string | null;
  /** Why zones without a rule show no dates. */
  noRuleNote?: string;
  sources: { name: string; url: string; used_for: string }[];
}

export const moreCrops = moreData.crops as unknown as MoreCrop[];

// Hard rule: no number without a source line. Every rule needs its source.
for (const c of moreCrops) {
  for (const r of c.rules) {
    if (!r.source_name || !/^https:\/\//.test(r.url) || !r.quote) throw new Error(`more-crops.json: ${c.slug} rule for zones ${r.zones} lacks a source`);
  }
  for (const z of zones) {
    if (c.rules.filter((r) => z.zone >= r.zones[0] && z.zone <= r.zones[1]).length > 1) throw new Error(`more-crops.json: ${c.slug} has two rules for zone ${z.zone}`);
  }
}

const NAMES: Record<string, { one: string; many: string; slug: string }> = {
  tomato: { one: 'Tomato', many: 'tomatoes', slug: 'tomatoes' },
  pepper: { one: 'Pepper', many: 'peppers', slug: 'peppers' },
  onion: { one: 'Onion', many: 'onions', slug: 'onions' },
};

export interface ZoneRow {
  zone: Zone;
  windows: WindowEntry[];
  rule: Rule | null;
  harvest: string;
}

export interface CityRow {
  city: City;
  windows: WindowEntry[];
  link: string | null;
}

export interface WhenPage {
  /** Crop-shaped view: name, spacing, depth, sun, days, watchOut, season. */
  crop: Crop & { minSoilTempF: number | null };
  one: string;
  many: string;
  path: string;
  /** One rule for all zones (calendar crops), or one per zone range. */
  rules: Rule[] | null;
  harvestNote: string | null;
  noRuleNote: string | null;
  /** "3-10" or "3-8": the zones that get dates. */
  zoneSpan: string;
  /** Distinct action labels in order, used as table columns. */
  columns: string[];
  zoneRows: ZoneRow[];
  cityRows: CityRow[];
  /** Cities skipped because frost is rare there (under 50% of years). */
  rareFrost: City[];
  /** Cities skipped because no rule covers their zone. */
  noRule: City[];
  sources: { name: string; url: string; used_for?: string }[];
}

function harvestFor(crop: Crop, w: WindowEntry[]): string {
  const out = w.find((e) => e.method !== 'indoors') ?? w[0];
  return `${formatDay(out.startDay + crop.daysToHarvest[0])} - ${formatDay(out.startDay + crop.daysToHarvest[1])}`;
}

/** Sort key: spring windows by day of year; fall windows counted from July 1, so a January date sorts last. */
const order = (w: WindowEntry) => (w.fall ? (((w.startDay - 182) % 365) + 365) % 365 : w.startDay);

const typical = cities.filter((c) => hasTypicalFrost(c) && c.lastFrost.p50 && c.firstFrost.p50 && c.zone !== null);

function build(
  crop: Crop & { minSoilTempF: number | null },
  n: { one: string; many: string; slug: string },
  rules: Rule[] | null,
  harvestNote: string | null,
  noRuleNote: string | null,
  sources: WhenPage['sources'],
): WhenPage {
  const ruleFor = (zone: number) => (rules ? rules.find((r) => zone >= r.zones[0] && zone <= r.zones[1]) ?? null : null);
  const cropFor = (zone: number): Crop | null => {
    if (!rules) return crop;
    const r = ruleFor(zone);
    return r ? { ...crop, actions: r.actions, fallSow: false } : null;
  };
  const zoneRows = zones.map((zone) => {
    const c = cropFor(zone.zone);
    const windows = c ? cropWindows(c, zone.lastFrostDay, zone.firstFrostDay) : [];
    return {
      zone,
      windows,
      rule: ruleFor(zone.zone),
      harvest: harvestNote ?? (windows.length ? harvestFor(crop, windows) : '-'),
    };
  });
  const columns = [...new Set(zoneRows.flatMap((r) => r.windows.map((w) => w.label)))];
  const cityRows = typical
    .filter((city) => cropFor(city.zone!))
    .map((city) => ({
      city,
      windows: cropWindows(cropFor(city.zone!)!, dayOfYear(city.lastFrost.p50!), dayOfYear(city.firstFrost.p50!)),
      link: toolLink(city, city.zone!),
    }))
    .sort((a, b) => order(a.windows[0]) - order(b.windows[0]) || a.city.city.localeCompare(b.city.city));
  return {
    crop,
    one: n.one,
    many: n.many,
    path: `/when-to-plant/${n.slug}/`,
    rules,
    harvestNote,
    noRuleNote,
    zoneSpan: (() => { const zs = zoneRows.filter((r) => r.windows.length).map((r) => r.zone.zone); return `${Math.min(...zs)}-${Math.max(...zs)}`; })(),
    columns,
    zoneRows,
    cityRows,
    rareFrost: cities.filter((c) => !hasTypicalFrost(c)),
    noRule: typical.filter((c) => !cropFor(c.zone!)),
    sources,
  };
}

export const whenPages: WhenPage[] = [
  ...Object.entries(NAMES).map(([cropSlug, n]) => {
    const crop = crops.find((c) => c.slug === cropSlug);
    if (!crop) throw new Error(`whenToPlant: no crop "${cropSlug}" in the data`);
    return build(crop, n, null, null, null, []);
  }),
  ...moreCrops.map((m) => {
    const crop = {
      ...m, actions: m.rules[0].actions, fallSow: false, succession: false, difficulty: 0, why: '',
    } as Crop & { minSoilTempF: number | null };
    return build(crop, { one: m.one, many: m.many, slug: m.pageSlug }, m.rules, m.harvestNote ?? null, m.noRuleNote ?? null, m.sources);
  }),
];

/** "2 to 3 weeks after" / "4 to 2 weeks before" the frost date, in plain words. */
export function weeksPhrase(weeks: [number, number], frost: string): string {
  const [a, b] = weeks;
  if (a >= 0 && b >= 0) return `${a === b ? a : `${a} to ${b}`} week${b === 1 ? '' : 's'} after ${frost}`;
  if (a <= 0 && b <= 0) {
    const [x, y] = [-b, -a];
    if (x === 0) return `up to ${y} week${y === 1 ? '' : 's'} before ${frost}`;
    return `${x === y ? x : `${x} to ${y}`} weeks before ${frost}`;
  }
  return `from ${-a} week${a === -1 ? '' : 's'} before to ${b} week${b === 1 ? '' : 's'} after ${frost}`;
}

export const whenPageFor = (cropSlug: string) => whenPages.find((p) => p.crop.slug === cropSlug);
