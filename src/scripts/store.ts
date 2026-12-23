/** Saved and compared vehicles, kept in this browser only. */
export const MAX_COMPARE = 3;
type List = 'saved' | 'compare';
const key = (l: List) => `compass-motors:${l}`;

export function read(l: List): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key(l)) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function write(l: List, v: string[]) {
  try { localStorage.setItem(key(l), JSON.stringify(v)); } catch { /* Private mode: works until the page closes. */ }
  document.dispatchEvent(new CustomEvent('store', { detail: l }));
}

/** Returns what happened, so the caller can say it. */
export function toggle(l: List, slug: string): 'added' | 'removed' | 'full' {
  const v = read(l);
  if (v.includes(slug)) { write(l, v.filter((x) => x !== slug)); return 'removed'; }
  if (l === 'compare' && v.length >= MAX_COMPARE) return 'full';
  write(l, [...v, slug]);
  return 'added';
}
