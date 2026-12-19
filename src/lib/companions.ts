import data from '@/data/companions.json';
import { crops, type Crop } from '@/lib/calendar';

export type Evidence = 'tested' | 'advice' | 'chart' | 'unproven';

export interface Pairing {
  partner: string;
  benefit: string;
  evidence: Evidence;
  source_name: string;
  url: string;
  quote: string;
}

export interface CropCompanions {
  good: Pairing[];
  avoid: Pairing[];
  claim: Pairing[];
}

export const companionsNote = data.note as string;
export const generalSources = data.general_sources as { name: string; url: string; quote: string }[];
const byCrop = data.crops as Record<string, CropCompanions>;

/** Plain-language label shown in the tables. */
export const EVIDENCE_LABEL: Record<Evidence, string> = {
  tested: 'Study found it',
  advice: 'Extension advice',
  chart: 'Chart only, no reason given',
  unproven: 'Not supported',
};

export const EVIDENCE_HELP: Record<Evidence, string> = {
  tested: 'A field or greenhouse study measured the effect (the line says where, and on which crop).',
  advice: 'A university extension service recommends it and gives a practical reason (shade, roots, timing, disease).',
  chart: "Listed on the UC Master Gardener (San Diego County) companion chart, which gives no reason. University extension writers warn that charts like it are mostly tradition.",
  unproven: 'A common claim that a university source says research does not support.',
};

const RANK: Record<Evidence, number> = { tested: 0, advice: 1, chart: 2, unproven: 3 };
const ranked = (list: Pairing[]) => [...list].sort((a, b) => RANK[a.evidence] - RANK[b.evidence]);

/** What people search for, per crop: "tomato companion plants". */
const SEARCH_NAME: Record<string, { one: string; many: string }> = {
  tomato: { one: 'Tomato', many: 'tomatoes' },
  pepper: { one: 'Pepper', many: 'peppers' },
  cucumber: { one: 'Cucumber', many: 'cucumbers' },
  zucchini: { one: 'Zucchini', many: 'zucchini' },
  lettuce: { one: 'Lettuce', many: 'lettuce' },
  'bush-beans': { one: 'Bean', many: 'beans' },
  peas: { one: 'Pea', many: 'peas' },
  carrot: { one: 'Carrot', many: 'carrots' },
  onion: { one: 'Onion', many: 'onions' },
  radish: { one: 'Radish', many: 'radishes' },
  spinach: { one: 'Spinach', many: 'spinach' },
  kale: { one: 'Kale', many: 'kale' },
};

export interface CompanionPage {
  crop: Crop;
  one: string;
  many: string;
  path: string;
  good: Pairing[];
  avoid: Pairing[];
  claim: Pairing[];
}

export const companionPages: CompanionPage[] = crops.map((crop) => {
  const c = byCrop[crop.slug];
  if (!c) throw new Error(`companions.json has no entry for ${crop.slug}`);
  for (const p of [...c.good, ...c.avoid, ...c.claim]) {
    if (!p.url || !p.quote || !p.source_name) throw new Error(`companions.json: ${crop.slug} / ${p.partner} has no source`);
  }
  const n = SEARCH_NAME[crop.slug];
  return {
    crop,
    one: n.one,
    many: n.many,
    path: `/companion-planting/${crop.slug}/`,
    good: ranked(c.good),
    avoid: ranked(c.avoid),
    claim: c.claim,
  };
});

export const companionPageFor = (slug: string) => companionPages.find((p) => p.crop.slug === slug);

/** "a, b and c" */
export const listOf = (xs: string[]) =>
  xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;

/** Lowercase a partner name for prose, keeping proper nouns ("Blue Hubbard", "Three Sisters"). */
export const inProse = (s: string) =>
  /^(French|African|Blue Hubbard|Three Sisters)\b/.test(s) ? s : s.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase());

/** Unique sources used on one page, in order of first use. */
export function sourcesOf(page: CompanionPage) {
  const seen = new Map<string, string>();
  for (const p of [...page.good, ...page.avoid, ...page.claim]) if (!seen.has(p.url)) seen.set(p.url, p.source_name);
  return [...seen].map(([url, name]) => ({ url, name }));
}
