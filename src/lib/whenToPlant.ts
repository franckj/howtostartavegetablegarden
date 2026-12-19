import { crops, zones, cropWindows, formatDay, type Crop, type WindowEntry, type Zone } from '@/lib/calendar';
import { cities, hasTypicalFrost, dayOfYear, toolLink, type City } from '@/lib/cities';

/**
 * "When to plant X" pages. Every date is computed from the crop's actions in
 * crops.json and a pair of frost dates (a zone's defaults or a city's NOAA
 * normals), through the same cropWindows() the calendar uses: the pages can
 * never disagree with the zone calendars.
 */
const NAMES: Record<string, { one: string; many: string; slug: string }> = {
  tomato: { one: 'Tomato', many: 'tomatoes', slug: 'tomatoes' },
  pepper: { one: 'Pepper', many: 'peppers', slug: 'peppers' },
  onion: { one: 'Onion', many: 'onions', slug: 'onions' },
};

export interface ZoneRow {
  zone: Zone;
  windows: WindowEntry[];
  harvest: string;
}

export interface CityRow {
  city: City;
  windows: WindowEntry[];
  link: string | null;
}

export interface WhenPage {
  crop: Crop;
  one: string;
  many: string;
  path: string;
  /** Distinct action labels in order, used as table columns. */
  columns: string[];
  zoneRows: ZoneRow[];
  cityRows: CityRow[];
  /** Cities skipped because frost is rare there (under 50% of years). */
  rareFrost: City[];
}

/** Earliest harvest: start of the main outdoor window + days to harvest. */
function harvestFor(crop: Crop, w: WindowEntry[]): string {
  const out = w.find((e) => e.method !== 'indoors') ?? w[0];
  return `${formatDay(out.startDay + crop.daysToHarvest[0])} - ${formatDay(out.startDay + crop.daysToHarvest[1])}`;
}

export const whenPages: WhenPage[] = Object.entries(NAMES).map(([cropSlug, n]) => {
  const crop = crops.find((c) => c.slug === cropSlug);
  if (!crop) throw new Error(`whenToPlant: no crop "${cropSlug}" in the data`);
  const columns = [...new Set(cropWindows(crop, 100, 280).map((w) => w.label))];
  const zoneRows = zones.map((zone) => {
    const windows = cropWindows(crop, zone.lastFrostDay, zone.firstFrostDay);
    return { zone, windows, harvest: harvestFor(crop, windows) };
  });
  const typical = cities.filter((c) => hasTypicalFrost(c) && c.lastFrost.p50 && c.firstFrost.p50 && c.zone !== null);
  const cityRows = typical
    .map((city) => ({
      city,
      windows: cropWindows(crop, dayOfYear(city.lastFrost.p50!), dayOfYear(city.firstFrost.p50!)),
      link: toolLink(city, city.zone!),
    }))
    .sort((a, b) => a.windows[0].startDay - b.windows[0].startDay || a.city.city.localeCompare(b.city.city));
  return {
    crop,
    one: n.one,
    many: n.many,
    path: `/when-to-plant/${n.slug}/`,
    columns,
    zoneRows,
    cityRows,
    rareFrost: cities.filter((c) => !hasTypicalFrost(c)),
  };
});

/** "2 to 3 weeks after" / "4 to 2 weeks before" the frost date, in plain words. */
export function weeksPhrase(weeks: [number, number], frost: string): string {
  const [a, b] = weeks;
  if (a >= 0 && b >= 0) return `${a === b ? a : `${a} to ${b}`} week${b === 1 ? '' : 's'} after ${frost}`;
  if (a <= 0 && b <= 0) {
    const [x, y] = [-b, -a];
    return `${x === y ? x : `${x} to ${y}`} weeks before ${frost}`;
  }
  return `from ${-a} week${a === -1 ? '' : 's'} before to ${b} week${b === 1 ? '' : 's'} after ${frost}`;
}

export const whenPageFor = (cropSlug: string) => whenPages.find((p) => p.crop.slug === cropSlug);
