import { filterKeys, isSort, search, type Filters, type Row, type Sort } from '../lib/inventory';

const root = document.querySelector<HTMLElement>('[data-inventory]')!;
const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
const rows: Row[] = JSON.parse($('[data-rows]').textContent!);
const form = $<HTMLFormElement>('[data-form]'), sort = $<HTMLSelectElement>('[data-sort]'), grid = $('[data-cards]');
const dialog = $<HTMLDialogElement>('#filters');
const cards = new Map([...grid.querySelectorAll<HTMLElement>('[data-card]')].map((c) => [c.dataset.card!, c]));
const model = form.elements.namedItem('model') as HTMLSelectElement;
const allModels = [...model.options].slice(1).map((o) => o.value);
const control = (k: string) => form.elements.namedItem(k) as HTMLInputElement | HTMLSelectElement;

const read = (): Filters => Object.fromEntries(filterKeys.map((k) => [k, control(k).value.trim()]).filter(([, v]) => v));

/** Only offer models of the chosen make. */
function syncModels(make?: string) {
  const keep = model.value;
  const names = make ? allModels.filter((m) => rows.some((r) => r.make === make && r.model === m)) : allModels;
  model.replaceChildren(model.options[0]!, ...names.map((m) => new Option(m, m)));
  model.value = names.includes(keep) ? keep : '';
}

function chipText(k: string, v: string) {
  const c = control(k);
  if (k === 'q') return `“${v}”`;
  const t = c instanceof HTMLSelectElement ? (c.selectedOptions[0]?.text ?? v) : v;
  return { minPrice: `From LKR ${t}`, maxPrice: `Up to LKR ${t}`, minYear: `From ${t}`, maxYear: `Up to ${t}` }[k] ?? t;
}

function render(push = true) {
  syncModels(control('make').value);
  const f = read();
  const found = search(rows, f, sort.value as Sort);
  const apply = () => {
    cards.forEach((c) => (c.hidden = true));
    found.forEach((r) => { const c = cards.get(r.slug)!; c.hidden = false; grid.append(c); });
    const n = found.length;
    $('[data-count]').textContent = `${n} ${n === 1 ? 'vehicle' : 'vehicles'}`;
    $('[data-count-btn]').textContent = String(n);
    $('[data-empty]').hidden = n > 0;
    const active = Object.entries(f);
    $('[data-active-count]').textContent = active.length ? `(${active.length})` : '';
    $('[data-chips]').replaceChildren(...active.map(([k, v]) => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = chipText(k, v); b.setAttribute('aria-label', `Remove filter: ${chipText(k, v)}`);
      b.onclick = () => { control(k).value = ''; render(); };
      li.append(b); return li;
    }));
  };
  apply();
  if (push) {
    const p = new URLSearchParams(f as Record<string, string>);
    if (sort.value !== 'newest') p.set('sort', sort.value);
    history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
  }
}

const params = new URLSearchParams(location.search);
control('make').value = params.get('make') ?? '';
syncModels(control('make').value);
filterKeys.forEach((k) => {
  const v = params.get(k); if (!v) return;
  const c = control(k); c.value = v;
  // A price that is not in the list still filters, so shared links keep working.
  if (c instanceof HTMLSelectElement && c.value !== v && /Price|Mileage|Year/.test(k) && Number(v) > 0) { c.add(new Option(Number(v).toLocaleString('en-US'), v)); c.value = v; }
});
const s = params.get('sort'); if (isSort(s)) sort.value = s;

form.addEventListener('input', () => render());
form.addEventListener('submit', (e) => { e.preventDefault(); if (dialog.matches(':modal')) dialog.close(); });
sort.addEventListener('change', () => render());
root.querySelectorAll('[data-clear]').forEach((b) => b.addEventListener('click', () => { filterKeys.forEach((k) => (control(k).value = '')); render(); }));

$('[data-filters-open]').addEventListener('click', () => dialog.showModal());
root.querySelectorAll('[data-filters-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
matchMedia('(min-width: 1081px)').addEventListener('change', () => { if (dialog.open) dialog.close(); });

const views = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];
const setView = (v: string) => { grid.classList.toggle('as-list', v === 'list'); views.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); };
views.forEach((b) => b.addEventListener('click', () => { setView(b.dataset.view!); try { localStorage.setItem('compass-motors:view', b.dataset.view!); } catch { /* not saved */ } }));
try { if (localStorage.getItem('compass-motors:view') === 'list') setView('list'); } catch { /* default view */ }
render(false);
