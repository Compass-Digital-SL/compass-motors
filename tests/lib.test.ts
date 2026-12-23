import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { vehicles } from '../src/data/vehicles.ts';
import { availabilities, bodyTypes } from '../src/data/types.ts';
import { categories, inCategory, matches, related, search, sorts, type Sort } from '../src/lib/inventory.ts';
import { estimate } from '../src/lib/finance.ts';
import { isEmail, isPhone, whatsappMessage, whatsappUrl } from '../src/lib/enquiry.ts';
import { draw } from '../src/lib/drawing.ts';

const slugs = (f: Parameters<typeof search>[1], s?: Sort) => search(vehicles, f, s).map((v) => v.slug);

test('inventory data is complete and unique', () => {
  assert.equal(new Set(vehicles.map((v) => v.slug)).size, vehicles.length);
  assert.equal(new Set(vehicles.map((v) => v.id)).size, vehicles.length);
  const credits = new Set(JSON.parse(readFileSync('src/data/credits.json', 'utf8')).map((c: { file: string }) => c.file));
  for (const v of vehicles) {
    assert.ok(v.images.length && v.features.length && v.safety.length, v.slug);
    assert.equal(v.fuelType === 'Electric', v.engineCapacity === null, v.slug);
    for (const i of v.images) { assert.ok(existsSync(`src/assets/photos/${i.file}.jpg`), i.file); assert.ok(credits.has(i.file), `credit for ${i.file}`); assert.ok(i.alt.length > 10); }
  }
  for (const a of availabilities) assert.ok(vehicles.some((v) => v.availability === a), a);
});

test('every category has a vehicle, and electric cuts across body types', () => {
  for (const c of categories) assert.ok(vehicles.some((v) => inCategory(v, c.id)), c.id);
  const atto = vehicles.find((v) => v.model === 'Atto 3')!;
  assert.ok(inCategory(atto, 'electric') && inCategory(atto, 'crossover'));
  assert.equal(inCategory(atto, 'nonsense'), false);
});

test('each filter returns exactly the vehicles that satisfy it', () => {
  const check = (f: Parameters<typeof matches>[1], ok: (v: (typeof vehicles)[number]) => boolean) =>
    assert.deepEqual(slugs(f).sort(), vehicles.filter(ok).map((v) => v.slug).sort(), JSON.stringify(f));
  check({ make: 'Toyota' }, (v) => v.make === 'Toyota');
  check({ model: 'Swift' }, (v) => v.model === 'Swift');
  check({ minPrice: '20000000', maxPrice: '30000000' }, (v) => v.price >= 2e7 && v.price <= 3e7);
  check({ minYear: '2020', maxYear: '2022' }, (v) => v.year >= 2020 && v.year <= 2022);
  check({ category: 'suv' }, (v) => v.bodyType === 'SUV');
  check({ category: 'electric' }, (v) => v.fuelType === 'Electric');
  check({ fuel: 'Hybrid' }, (v) => v.fuelType === 'Hybrid');
  check({ transmission: 'Manual' }, (v) => v.transmission === 'Manual');
  check({ condition: 'Reconditioned' }, (v) => v.condition === 'Reconditioned');
  check({ maxMileage: '25000' }, (v) => v.mileage <= 25000);
  check({ availability: 'Reserved' }, (v) => v.availability === 'Reserved');
  check({ q: 'toyota hybrid' }, (v) => v.make === 'Toyota' && v.fuelType === 'Hybrid');
  check({ make: 'Toyota', fuel: 'Electric' }, () => false);
  check({ maxPrice: 'abc' }, () => true);
});

test('sorting orders by the right field and keeps sold vehicles last', () => {
  for (const s of Object.keys(sorts) as Sort[]) {
    const r = search(vehicles, {}, s);
    assert.equal(r.at(-1)!.availability, 'Sold', s);
    const live = r.filter((v) => v.availability !== 'Sold');
    for (let i = 1; i < live.length; i++) {
      const [a, b] = [live[i - 1]!, live[i]!];
      const ok = { newest: a.listedAt >= b.listedAt, 'price-asc': a.price <= b.price, 'price-desc': a.price >= b.price, 'year-asc': a.year <= b.year, 'year-desc': a.year >= b.year }[s];
      assert.ok(ok, `${s} at ${i}`);
    }
  }
});

test('related vehicles exclude the vehicle itself and sold ones', () => {
  for (const v of vehicles) {
    const r = related(v, vehicles);
    assert.equal(r.length, 3);
    assert.ok(r.every((x) => x.slug !== v.slug && x.availability !== 'Sold'));
  }
});

test('finance estimate', () => {
  assert.deepEqual(estimate(20e6, 8e6, 60), { financed: 12e6, monthly: 2e5 });
  assert.equal(Math.round(estimate(1e6, 0, 12, 12)!.monthly), 88849); // standard annuity result
  const invalid: [number, number, number, number?][] = [[0, 0, 12], [1e6, 1e6, 12], [1e6, -1, 12], [1e6, 0, 0], [NaN, 0, 12], [1e6, 0, 12, -2]];
  for (const bad of invalid) assert.equal(estimate(...bad), null);
});

test('WhatsApp message carries the vehicle, and no number means no link', () => {
  const v = vehicles[0]!;
  const m = whatsappMessage(v, 'https://example.com');
  for (const part of [v.make, v.model, String(v.year), '21,900,000', `https://example.com/vehicles/${v.slug}`]) assert.ok(m.includes(part), part);
  assert.equal(whatsappUrl('', m), null);
  assert.equal(whatsappUrl('+94 70', m), null);
  assert.ok(whatsappUrl('94700000000', m)!.startsWith('https://wa.me/94700000000?text=Hello%20'));
});

test('contact validation', () => {
  for (const p of ['0711234567', '+94 71 123 4567', '(011) 234-5678']) assert.ok(isPhone(p), p);
  for (const p of ['', '12345', 'call me', '07112345678901234']) assert.ok(!isPhone(p), p);
  for (const e of ['a@b.lk', 'first.last@example.com']) assert.ok(isEmail(e), e);
  for (const e of ['a@b', 'a b@c.lk', '@c.lk']) assert.ok(!isEmail(e), e);
});

test('drawings stay inside the vehicle dimensions', () => {
  for (const type of bodyTypes) {
    const v = vehicles.find((x) => x.bodyType === type)!;
    const d = draw(type, v.dimensions);
    assert.doesNotMatch(d.body + d.glass.join(''), /NaN|undefined/);
    const pts = d.body.replace(/A[^A-Z]*/g, '').match(/-?\d+/g)!.map(Number);
    pts.forEach((n, i) => assert.ok(n >= -5 && n <= (i % 2 ? v.dimensions.height : v.dimensions.length) + 5, `${type} ${n}`));
    assert.equal(d.wheels[1]!.cx - d.wheels[0]!.cx, v.dimensions.wheelbase);
  }
});
