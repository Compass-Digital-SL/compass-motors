import type { Vehicle } from '../data/types.ts';

/** The fields filtering needs. Small enough to embed in the page. */
export type Row = Pick<
  Vehicle,
  | 'slug' | 'make' | 'model' | 'year' | 'price' | 'condition' | 'mileage' | 'fuelType'
  | 'transmission' | 'bodyType' | 'availability' | 'listedAt' | 'exteriorColour'
>;

export const categories = [
  { id: 'sedan', label: 'Sedans', body: 'Sedan' },
  { id: 'hatchback', label: 'Hatchbacks', body: 'Hatchback' },
  { id: 'suv', label: 'SUVs', body: 'SUV' },
  { id: 'crossover', label: 'Crossovers', body: 'Crossover' },
  { id: 'mpv', label: 'MPVs', body: 'MPV' },
  { id: 'van', label: 'Vans', body: 'Van' },
  { id: 'pickup', label: 'Pickup Trucks', body: 'Pickup' },
  { id: 'commercial', label: 'Commercial Vehicles', body: 'Commercial' },
  { id: 'electric', label: 'Electric Vehicles', body: null },
] as const;

/** Electric is a kind of power, not a body shape, so an electric crossover belongs to both. */
export const inCategory = (v: Pick<Vehicle, 'bodyType' | 'fuelType'>, id: string) => {
  const c = categories.find((x) => x.id === id);
  if (!c) return false;
  return c.body === null ? v.fuelType === 'Electric' : v.bodyType === c.body;
};

export const filterKeys = [
  'q', 'make', 'model', 'category', 'fuel', 'transmission', 'condition', 'availability',
  'minPrice', 'maxPrice', 'minYear', 'maxYear', 'maxMileage',
] as const;
export type Filters = Partial<Record<(typeof filterKeys)[number], string>>;

const num = (s?: string) => {
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

export function matches(v: Row, f: Filters): boolean {
  if (f.q) {
    const text = [v.make, v.model, v.year, v.bodyType, v.fuelType, v.exteriorColour, v.condition].join(' ').toLowerCase();
    if (!f.q.toLowerCase().trim().split(/\s+/).every((w) => text.includes(w))) return false;
  }
  if (f.make && v.make !== f.make) return false;
  if (f.model && v.model !== f.model) return false;
  if (f.category && !inCategory(v, f.category)) return false;
  if (f.fuel && v.fuelType !== f.fuel) return false;
  if (f.transmission && v.transmission !== f.transmission) return false;
  if (f.condition && v.condition !== f.condition) return false;
  if (f.availability && v.availability !== f.availability) return false;
  const [minP, maxP, minY, maxY, maxM] = [f.minPrice, f.maxPrice, f.minYear, f.maxYear, f.maxMileage].map(num);
  if (minP !== null && v.price < minP) return false;
  if (maxP !== null && v.price > maxP) return false;
  if (minY !== null && v.year < minY) return false;
  if (maxY !== null && v.year > maxY) return false;
  if (maxM !== null && v.mileage > maxM) return false;
  return true;
}

export const sorts = {
  newest: 'Newest listed',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  'year-desc': 'Year: newest first',
  'year-asc': 'Year: oldest first',
} as const;
export type Sort = keyof typeof sorts;
export const isSort = (s: string | null): s is Sort => !!s && Object.hasOwn(sorts, s);

const compare: Record<Sort, (a: Row, b: Row) => number> = {
  newest: (a, b) => b.listedAt.localeCompare(a.listedAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'year-desc': (a, b) => b.year - a.year,
  'year-asc': (a, b) => a.year - b.year,
};

/** Sold vehicles always follow the ones a visitor can still ask about. */
export const search = (rows: Row[], f: Filters, sort: Sort = 'newest') =>
  rows
    .filter((v) => matches(v, f))
    .sort((a, b) => Number(a.availability === 'Sold') - Number(b.availability === 'Sold') || compare[sort](a, b));

export function related<T extends Vehicle>(v: T, all: T[], count = 3): T[] {
  const score = (o: T) =>
    (o.bodyType === v.bodyType ? 4 : 0) + (o.fuelType === v.fuelType ? 2 : 0) + (o.make === v.make ? 1 : 0) -
    Math.abs(o.price - v.price) / v.price;
  return all
    .filter((o) => o.slug !== v.slug && o.availability !== 'Sold')
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}
