import { isEmail, isPhone } from '../lib/enquiry';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

function problem(c: Control): string {
  const v = c.value.trim();
  const label = c.labels?.[0]?.firstChild?.textContent?.trim().toLowerCase() ?? 'this field';
  if (!v) return !c.required ? '' : c instanceof HTMLSelectElement ? `Choose an option for “${label}”.` : `Enter your ${label}.`.replace('your make', 'the make').replace('your model', 'the model').replace('your mileage', 'the mileage').replace('your preferred', 'a preferred');
  if (c.type === 'email' && !isEmail(v)) return 'Enter an email address like name@example.com.';
  if (c.type === 'tel' && !isPhone(v)) return 'Enter a phone number with at least 9 digits.';
  if ('number' in c.dataset && !/^\d[\d, ]*$/.test(v)) return 'Use numbers only.';
  if ('future' in c.dataset && v < today()) return 'Choose today or a later date.';
  return '';
}

function show(c: Control, msg: string) {
  const id = `${c.id}-error`;
  let el = document.getElementById(id);
  if (!msg) { el?.remove(); c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); return; }
  if (!el) { el = document.createElement('p'); el.id = id; el.className = 'error'; c.after(el); }
  el.textContent = msg;
  c.setAttribute('aria-invalid', 'true');
  c.setAttribute('aria-describedby', id);
}

document.querySelectorAll<HTMLElement>('[data-enquiry]').forEach((box) => {
  const form = box.querySelector('form')!;
  const result = box.querySelector<HTMLElement>('[data-result]')!;
  const controls = [...form.querySelectorAll<Control>('input:not([type=hidden]), select, textarea')];
  const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;

  controls.forEach((c) => {
    if ('future' in c.dataset) (c as HTMLInputElement).min = today();
    c.addEventListener('input', () => { if (c.getAttribute('aria-invalid')) show(c, problem(c)); });
  });

  // /test-drive?vehicle=slug and /services?vehicle=slug#finance arrive with the vehicle chosen.
  const wanted = new URLSearchParams(location.search).get('vehicle');
  const select = form.querySelector<HTMLSelectElement>('[data-vehicle-select]');
  const option = wanted && [...(select?.options ?? [])].find((o) => o.dataset.slug === wanted);
  if (select && option) select.value = option.value;

  const finish = (title: string, text: string, details: string) => {
    result.querySelector('[data-result-title]')!.textContent = title;
    result.querySelector('[data-result-text]')!.textContent = text;
    result.querySelector('[data-result-copy]')!.textContent = details;
    result.hidden = false;
    form.hidden = true;
    result.focus();
  };
  result.querySelector('[data-again]')!.addEventListener('click', () => { result.hidden = true; form.hidden = false; controls[0]?.focus(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = controls.filter((c) => { const p = problem(c); show(c, p); return p; });
    if (bad.length) { bad[0]!.focus(); return; }

    const data = Object.fromEntries([...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => [k, String(v).trim()]));
    const details = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
    const kind = box.dataset.enquiry!, endpoint = box.dataset.endpoint;

    if (!endpoint) {
      finish('Your details are complete, but nothing was sent', 'This is a demonstration site with no inbox behind it. These are the details the dealership would receive:', details);
      return;
    }
    button.disabled = true;
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, ...data }) });
      if (!r.ok) throw new Error(String(r.status));
      finish('Your request was sent', kind === 'test-drive' ? 'The team has your request. The test drive is not booked until they confirm a time with you.' : 'The team has your details and can now reply to you.', details);
    } catch {
      finish('Your request was not sent', 'The connection failed. Copy your details, then go back to the form and try again.', details);
    } finally {
      button.disabled = false;
    }
  });
});
