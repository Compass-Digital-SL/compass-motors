import { read, toggle, write, MAX_COMPARE } from './store';
import { whatsappMessage, whatsappUrl } from '../lib/enquiry';

const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const announce = (t: string) => { const el = $('[data-announce]'); if (el) { el.textContent = ''; setTimeout(() => (el.textContent = t), 30); } };

/* Saved and compare buttons */
function paint() {
  const saved = read('saved'), compare = read('compare');
  document.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((b) => {
    const list = b.dataset.toggle === 'saved' ? saved : compare;
    const on = list.includes(b.dataset.slug!);
    b.setAttribute('aria-pressed', String(on));
    const label = $('[data-label]', b);
    if (label) label.textContent = b.dataset.toggle === 'saved' ? (on ? 'Saved' : 'Save') : on ? 'Comparing' : 'Compare';
  });
  const count = $('[data-saved-count]');
  if (count) { count.hidden = !saved.length; count.textContent = String(saved.length); count.closest('a')?.setAttribute('aria-label', `Saved vehicles, ${saved.length}`); }
  const tray = $('[data-tray]');
  if (tray) {
    tray.hidden = !compare.length || !/^\/($|vehicles|saved)/.test(location.pathname);
    $('[data-tray-count]', tray)!.textContent = `${compare.length} of ${MAX_COMPARE} selected`;
  }
}

document.addEventListener('store', paint);
window.addEventListener('storage', paint);
window.addEventListener('pageshow', paint);
paint();

document.addEventListener('click', async (e) => {
  const t = (e.target as Element).closest<HTMLElement>('[data-toggle],[data-open],[data-close],[data-tray-clear],[data-whatsapp],[data-copy]');
  if (!t) return;
  if (t.dataset.toggle) {
    const l = t.dataset.toggle as 'saved' | 'compare';
    const r = toggle(l, t.dataset.slug!);
    const where = l === 'saved' ? 'saved vehicles' : 'comparison';
    if (r === 'full') {
      announce(`You can compare up to ${MAX_COMPARE} vehicles. Remove one first.`);
      const names = $('[data-tray-names]');
      if (names) { names.textContent = '(maximum reached)'; setTimeout(() => (names.textContent = ''), 4000); }
    } else announce(`${t.dataset.name} ${r === 'added' ? 'added to' : 'removed from'} ${where}.`);
  } else if (t.dataset.open) {
    $<HTMLDialogElement>(`#${t.dataset.open}`)?.showModal();
  } else if ('close' in t.dataset) {
    t.closest('dialog')?.close();
  } else if ('trayClear' in t.dataset) {
    write('compare', []);
    announce('Comparison cleared.');
  } else if (t.dataset.whatsapp) {
    const box = $<HTMLDialogElement>('#whatsapp')!;
    const message = whatsappMessage(JSON.parse(t.dataset.whatsapp), location.origin);
    const url = whatsappUrl(box.dataset.number ?? '', message);
    if (url) { window.open(url, '_blank', 'noopener'); return; }
    $('[data-wa-text]', box)!.textContent = message;
    box.showModal();
  } else if ('copy' in t.dataset) {
    const text = t.parentElement?.querySelector('pre')?.textContent ?? '';
    const before = t.textContent;
    try { await navigator.clipboard.writeText(text); t.textContent = 'Copied'; announce('Copied.'); }
    catch { t.textContent = 'Select the text to copy it'; }
    setTimeout(() => (t.textContent = before), 2500);
  }
});

/* Click outside a dialog closes it */
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}));

/* Photo reveals */
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.wipe').forEach((el) => io.observe(el));
