// Browser checks for a built site. Uses the Chrome or Edge already installed.
//   npm run build && npm run preview     then, in a second terminal:
//   npm run test:browser                 all checks
//   npm run test:browser -- forms saved  only the named ones
// Set BASE_URL to check another address, such as the live site.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const B = process.env.BASE_URL ?? 'http://localhost:4321';
let b;
for (const channel of ['chrome', 'msedge']) {
  try {
    b = await chromium.launch({ channel });
    break;
  } catch {
    /* try the next browser */
  }
}
if (!b) throw new Error('Chrome or Edge is needed to run these checks.');
const T = {
  async links() {
    const seen = new Set(['/']),
      bad = [],
      img = [];
    const q = ['/'];
    while (q.length) {
      const batch = q.splice(0, 8);
      await Promise.all(
        batch.map(async (u) => {
          const r = await fetch(B + u);
          if (!r.ok) {
            bad.push(u + ' ' + r.status);
            return;
          }
          const h = await r.text();
          for (const [, x] of h.matchAll(/<a [^>]*href="(\/[^"#?]*)[^"]*"/g))
            if (!seen.has(x)) {
              seen.add(x);
              q.push(x);
            }
          for (const [, x] of h.matchAll(/(?:src|href)="(\/_astro\/[^"]+)"/g)) img.push(x);
          const h1 = (h.match(/<h1/g) || []).length;
          if (h1 !== 1) bad.push(u + ' h1 x' + h1);
          if (!/<title>[^<]{10,}/.test(h) || !/name="description" content="[^"]{20,}/.test(h) || !/og:image" content="https/.test(h))
            bad.push(u + ' meta');
          for (const [, id] of h.matchAll(/href="#([^"]+)"/g)) if (!h.includes(`id="${id}"`)) bad.push(u + ' #' + id);
        }),
      );
    }
    const u = [...new Set(img)];
    for (let i = 0; i < u.length; i += 20)
      await Promise.all(
        u.slice(i, i + 20).map(async (x) => {
          if (!(await fetch(B + x, { method: 'HEAD' })).ok) bad.push(x);
        }),
      );
    assert.deepEqual(bad, []);
    return `${seen.size} pages, ${u.length} assets`;
  },
  async inventory(p) {
    await p.goto(B + '/vehicles');
    const n = () => p.locator('[data-card]:visible').count();
    const c = () => p.locator('[data-count]').innerText();
    assert.equal(await n(), 14);
    await p.selectOption('#make', 'Toyota');
    assert.equal(await n(), 4);
    assert.equal(await c(), '4 vehicles');
    assert.deepEqual(await p.locator('#model option').allInnerTexts(), [
      'Any model',
      'Alphard Z',
      'HiAce',
      'Land Cruiser Prado',
      'Prius Z',
    ]);
    await p.selectOption('#fuel', 'Hybrid');
    assert.equal(await n(), 2);
    assert.match(p.url(), /make=Toyota&fuel=Hybrid/);
    await p.reload();
    assert.equal(await n(), 2);
    await p.locator('[data-chips] button').first().click();
    assert.equal(await n(), 3);
    await p.selectOption('#transmission', 'Manual');
    assert.ok(await p.locator('[data-empty]').isVisible());
    await p.locator('[data-empty] [data-clear]').click();
    assert.equal(await n(), 14);
    const prices = async () => (await p.locator('[data-card]:visible .price').allInnerTexts()).map((t) => +t.replace(/\D/g, ''));
    await p.selectOption('[data-sort]', 'price-asc');
    let a = (await prices()).slice(0, -1);
    assert.deepEqual(
      a,
      [...a].sort((x, y) => x - y),
    );
    await p.selectOption('[data-sort]', 'price-desc');
    a = (await prices()).slice(0, -1);
    assert.deepEqual(
      a,
      [...a].sort((x, y) => y - x),
    );
    await p.fill('#q', 'zzz');
    assert.equal(await n(), 0);
    await p.fill('#q', 'electric');
    assert.equal(await n(), 2);
    await p.click('[data-view=list]');
    assert.ok(await p.locator('.cards.as-list').count());
    for (const [k, v, e] of [
      ['minPrice', '30000000', 4],
      ['maxYear', '2018', 2],
      ['condition', 'Brand New', 1],
      ['maxMileage', '10000', 2],
      ['availability', 'Sold', 1],
      ['category', 'electric', 2],
    ]) {
      await p.goto(B + `/vehicles?${k}=${v}`);
      assert.equal(await n(), e, k);
    }
    await p.goto(B + '/');
    await p.selectOption('#f-cat', 'suv');
    await p.click('.finder button');
    await p.waitForURL(/vehicles\?category=suv$/);
    assert.equal(await n(), 2);
  },
  async search(p) {
    await p.goto(B + '/');
    await p.click('[data-open=search]');
    await p.fill('#site-q', 'hybrid');
    await p.keyboard.press('Enter');
    await p.waitForURL(/q=hybrid/);
    assert.equal(await p.locator('[data-card]:visible').count(), 3);
  },
  async mobile(p) {
    await p.setViewportSize({ width: 375, height: 812 });
    await p.goto(B + '/vehicles');
    await p.click('[data-filters-open]');
    await p.selectOption('#fuel', 'Diesel');
    await p.locator('.ffoot [data-filters-close]').click();
    assert.equal(await p.locator('[data-card]:visible').count(), 7);
    assert.ok(!(await p.locator('#filters').isVisible()));
    await p.click('.burger');
    assert.ok(await p.locator('#menu').isVisible());
    await p.keyboard.press('Escape');
    assert.ok(!(await p.locator('#menu').isVisible()));
    await p.click('.burger');
    await p.locator('#menu a', { hasText: 'Services' }).click();
    await p.waitForURL(/services/);
  },
  async details(p) {
    await p.goto(B + '/vehicles/toyota-prius-2023');
    await p.locator('[data-go="3"]').click();
    await p.waitForTimeout(900);
    assert.equal(await p.locator('[data-go="3"]').getAttribute('aria-current'), 'true');
    await p.click('[data-step="1"]');
    await p.waitForTimeout(900);
    assert.equal(await p.locator('[data-go="4"]').getAttribute('aria-current'), 'true');
    await p.click('.ctas [data-whatsapp]');
    const m = await p.locator('[data-wa-text]').innerText();
    for (const x of ['Toyota Prius Z', '2023', 'LKR 21,900,000', '/vehicles/toyota-prius-2023']) assert.ok(m.includes(x), x);
    await p.keyboard.press('Escape');
    await p.locator('#vehicle [type=submit]').click();
    assert.equal(await p.locator('#vehicle .error').count(), 3);
    await p.fill('#vehicle-name', 'Test Person');
    await p.fill('#vehicle-phone', '0711234567');
    await p.fill('#vehicle-email', 'test@example.com');
    await p.locator('#vehicle [type=submit]').click();
    const r = await p.locator('[data-result]').innerText();
    assert.match(r, /nothing was sent/i);
    assert.match(r, /Toyota Prius Z \(2023\), LKR 21,900,000/);
    await p.locator('.ctas a', { hasText: 'test drive' }).click();
    await p.waitForURL(/test-drive\?vehicle/);
    assert.match(await p.locator('#test-drive-vehicle').inputValue(), /Prius/);
    await p.goto(B + '/vehicles/bmw-330i-2019');
    assert.equal(await p.locator('.ctas').count(), 0);
    assert.match(await p.locator('.buy').innerText(), /Sold/);
  },
  async compare(p) {
    await p.goto(B + '/compare');
    assert.ok(await p.locator('[data-empty]').isVisible());
    await p.goto(B + '/vehicles');
    const t = p.locator('[data-card]:visible [data-toggle=compare]');
    for (let i = 0; i < 3; i++) await t.nth(i).click();
    assert.match(await p.locator('[data-tray-count]').innerText(), /3 of 3/);
    await t.nth(3).click();
    assert.equal(await t.nth(3).getAttribute('aria-pressed'), 'false');
    await p.locator('[data-tray] a').click();
    await p.waitForURL(/compare/);
    assert.equal(await p.locator('thead th:visible').count(), 3);
    assert.equal(await p.locator('.shape:visible').count(), 3);
    assert.ok(await p.locator('[data-adder]').isHidden());
    await p.locator('[data-remove]:visible').first().click();
    assert.equal(await p.locator('thead th:visible').count(), 2);
    await p.selectOption('#add', 'suzuki-swift-2019');
    assert.equal(await p.locator('thead th:visible').count(), 3);
  },
  async saved(p) {
    await p.goto(B + '/saved');
    assert.ok(await p.locator('[data-none]').isVisible());
    await p.goto(B + '/vehicles/nissan-leaf-2019');
    await p.locator('.togs [data-toggle=saved]').click();
    assert.equal(await p.locator('[data-saved-count]').innerText(), '1');
    await p.goto(B + '/saved');
    assert.equal(await p.locator('[data-card]:visible').count(), 1);
    await p.locator('[data-toggle=saved]:visible').click();
    assert.ok(await p.locator('[data-none]').isVisible());
  },
  async forms(p) {
    await p.goto(B + '/test-drive');
    await p.selectOption('#test-drive-vehicle', { index: 1 });
    await p.fill('#test-drive-name', 'Test Person');
    await p.fill('#test-drive-phone', '12');
    await p.fill('#test-drive-email', 'x');
    await p.fill('#test-drive-date', '2020-01-01');
    await p.selectOption('#test-drive-time', 'Morning');
    await p.click('#test-drive [type=submit]');
    assert.equal(await p.locator('#test-drive .error').count(), 3);
    await p.fill('#test-drive-phone', '+94 71 123 4567');
    await p.fill('#test-drive-email', 't@example.com');
    await p.fill('#test-drive-date', '2030-01-01');
    await p.click('#test-drive [type=submit]');
    assert.match(await p.locator('[data-result]').innerText(), /nothing was sent/i);
    await p.goto(B + '/contact');
    await p.click('#contact [type=submit]');
    assert.equal(await p.locator('#contact .error').count(), 5);
    assert.equal(await p.evaluate(() => document.activeElement.id), 'contact-name');
    await p.goto(B + '/services?vehicle=byd-atto-3-2023');
    assert.equal(await p.inputValue('#calc-price'), '15,900,000');
    assert.match(await p.inputValue('#finance-vehicle'), /BYD/);
    await p.fill('#calc-price', '20,000,000');
    await p.fill('#calc-down', '8,000,000');
    assert.equal(await p.locator('[data-monthly]').innerText(), 'LKR 200,000');
    await p.fill('#calc-rate', '12');
    assert.equal(await p.locator('[data-monthly]').innerText(), 'LKR 266,933');
    await p.fill('#calc-down', '30000000');
    assert.match(await p.locator('[data-monthly]').innerText(), /Check/);
    for (const [k, v] of [
      ['make', 'Toyota'],
      ['model', 'Vitz'],
      ['km', '88,000'],
      ['name', 'Test Person'],
      ['phone', '0711234567'],
    ])
      await p.fill('#trade-in-' + k, v);
    await p.selectOption('#trade-in-year', '2015');
    await p.selectOption('#trade-in-cond', { index: 2 });
    await p.locator('form#trade-in [type=submit]').click();
    assert.match(await p.locator('[data-enquiry=trade-in] [data-result]').innerText(), /Model: Vitz/);
  },
  async overflow(p) {
    const out = [];
    for (const w of [320, 375, 768, 1024, 1366, 1920]) {
      await p.setViewportSize({ width: w, height: 800 });
      for (const u of ['/', '/vehicles', '/vehicles/mercedes-benz-c-class-2022', '/services', '/contact', '/credits', '/about']) {
        await p.goto(B + u, { waitUntil: 'domcontentloaded' });
        const o = await p.evaluate(() => {
          const W = document.documentElement.clientWidth;
          if (
            document.documentElement.scrollWidth <= W &&
            ![...document.querySelectorAll('main h1,main h2,main .btn,main .price')].some(
              (e) => e.getBoundingClientRect().right > W + 1 && e.offsetParent,
            )
          )
            return '';
          return [...document.querySelectorAll('main *')]
            .filter((e) => e.getBoundingClientRect().right > W + 1)
            .slice(0, 2)
            .map((e) => e.className || e.tagName)
            .join();
        });
        if (o) out.push(`${w}${u}:${o}`);
      }
    }
    assert.deepEqual(out, []);
  },
};
const pick = process.argv.slice(2);
let fail = 0;
const it = Object.entries(T)
  .filter(([k]) => !pick.length || pick.includes(k))
  [Symbol.iterator]();
await Promise.all(
  [1, 2, 3, 4].map(async () => {
    for (const [k, f] of it) {
      const ctx = await b.newContext({ viewport: { width: 1366, height: 850 }, reducedMotion: 'reduce' });
      const p = await ctx.newPage();
      p.setDefaultTimeout(6000);
      const errs = [];
      p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      p.on('pageerror', (e) => errs.push(e.message));
      p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
      try {
        const r = await f(p);
        assert.deepEqual(errs, []);
        console.log('PASS', k, r ?? '');
      } catch (e) {
        fail++;
        console.log('FAIL', k, e.message.slice(0, 600));
      }
      await ctx.close();
    }
  }),
);
// Exiting makes Playwright end the browser. Waiting for a graceful close can hang on Windows.
console.log(fail ? `${fail} failed` : 'all passed');
process.exit(fail ? 1 : 0);
