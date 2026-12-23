import type { BodyType, Dimensions } from '../data/types.ts';

/**
 * Side elevation of a vehicle, generated from its published dimensions.
 * Units are millimetres, front of the vehicle to the left, ground at y = height.
 * The outline is a simplified profile for its body type. Length, height and
 * wheelbase are to scale, so drawings can be compared with each other.
 */
type P = [x: number, y: number, radius?: number];

export interface Drawing {
  body: string;
  glass: string[];
  lines: string[];
  wheels: { cx: number; cy: number; r: number }[];
  length: number;
  height: number;
}

const f = (n: number) => Math.round(n);

/** Closed or open path through points, rounding each corner by its own radius. */
function path(points: P[], closed = true): string {
  const n = points.length;
  let d = '';
  points.forEach((p, i) => {
    const [x, y, r = 0] = p;
    if (!closed && (i === 0 || i === n - 1)) { d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; return; }
    const a = points[(i - 1 + n) % n]!, b = points[(i + 1) % n]!;
    const la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y);
    const ra = Math.min(r, la / 2), rb = Math.min(r, lb / 2);
    const s = [x + ((a[0] - x) / la) * ra, y + ((a[1] - y) / la) * ra];
    const e = [x + ((b[0] - x) / lb) * rb, y + ((b[1] - y) / lb) * rb];
    d += `${i ? 'L' : 'M'}${f(s[0]!)} ${f(s[1]!)}Q${f(x)} ${f(y)} ${f(e[0]!)} ${f(e[1]!)}`;
  });
  return closed ? d + 'Z' : d;
}

const overhang: Record<BodyType, number> = {
  Sedan: 0.47, Hatchback: 0.52, SUV: 0.45, Crossover: 0.48, MPV: 0.45, Van: 0.47, Pickup: 0.41, Commercial: 0.47,
};

export function draw(type: BodyType, dim: Dimensions): Drawing {
  const { length: L, height: H, wheelbase: WB } = dim;
  const F = (L - WB) * overhang[type];
  const R = F + WB;
  const big = type === 'SUV' || type === 'Pickup' || type === 'Commercial';
  const wr = big ? 385 : type === 'Van' || type === 'Crossover' || type === 'MPV' ? 350 : 325;
  const sill = big ? 330 : 230;
  const y = (h: number) => H - h; // height above ground to svg
  const at = (t: number) => F + WB * t;

  // Upper outline, front to back: [x, height above ground, corner radius]
  let top: P[];
  let glass: P[][];
  const lines: P[][] = [];

  switch (type) {
    case 'Sedan':
      top = [[30, 480, 160], [90, 690, 200], [at(0.1), 0.655 * H, 500], [at(0.2), 0.67 * H, 200], [at(0.5), 0.965 * H, 600], [at(0.68), H, 700], [at(0.86), 0.955 * H, 700], [R + 330, 0.745 * H, 300], [L - 70, 0.725 * H, 110], [L - 20, 520, 160]];
      glass = [[[at(0.3), 0.69 * H, 30], [at(0.53), 0.925 * H, 160], [at(0.62), 0.945 * H, 60], [at(0.62), 0.69 * H, 20]], [[at(0.65), 0.69 * H, 20], [at(0.65), 0.945 * H, 40], [at(0.82), 0.92 * H, 260], [R + 90, 0.72 * H, 60], [R - 60, 0.69 * H, 60]]];
      lines.push([[at(0.635), 0.67 * H], [at(0.635), sill + 90]], [[at(0.24), 0.66 * H], [at(0.24), sill + 90]]);
      break;
    case 'Hatchback':
      top = [[30, 480, 160], [100, 700, 200], [at(0.04), 0.625 * H, 500], [at(0.13), 0.645 * H, 200], [at(0.42), 0.965 * H, 500], [at(0.62), H, 800], [R + 60, 0.95 * H, 500], [L - 150, 0.9 * H, 90], [L - 40, 0.62 * H, 200], [L - 15, 480, 160]];
      glass = [[[at(0.24), 0.665 * H, 30], [at(0.46), 0.925 * H, 150], [at(0.57), 0.94 * H, 50], [at(0.57), 0.665 * H, 20]], [[at(0.6), 0.665 * H, 20], [at(0.6), 0.94 * H, 40], [R + 10, 0.9 * H, 200], [R + 180, 0.74 * H, 80], [R - 60, 0.67 * H, 60]]];
      lines.push([[at(0.585), 0.65 * H], [at(0.585), sill + 90]], [[at(0.18), 0.63 * H], [at(0.18), sill + 90]]);
      break;
    case 'Crossover':
      top = [[30, 560, 160], [90, 830, 180], [at(0.06), 0.63 * H, 500], [at(0.16), 0.645 * H, 200], [at(0.44), 0.965 * H, 500], [at(0.65), H, 900], [R + 40, 0.965 * H, 400], [L - 230, 0.91 * H, 90], [L - 60, 0.64 * H, 220], [L - 20, 560, 160]];
      glass = [[[at(0.26), 0.665 * H, 30], [at(0.47), 0.93 * H, 150], [at(0.58), 0.945 * H, 50], [at(0.58), 0.665 * H, 20]], [[at(0.61), 0.665 * H, 20], [at(0.61), 0.945 * H, 40], [R, 0.915 * H, 200], [L - 330, 0.76 * H, 90], [R - 20, 0.68 * H, 80]]];
      lines.push([[at(0.595), 0.65 * H], [at(0.595), sill + 90]], [[at(0.2), 0.63 * H], [at(0.2), sill + 90]]);
      break;
    case 'SUV':
      top = [[30, 620, 120], [70, 0.565 * H, 130], [at(0.08), 0.615 * H, 300], [at(0.2), 0.625 * H, 120], [at(0.4), 0.965 * H, 330], [at(0.62), H, 900], [L - 420, 0.975 * H, 200], [L - 200, 0.955 * H, 110], [L - 70, 0.6 * H, 160], [L - 25, 620, 120]];
      glass = [[[at(0.29), 0.645 * H, 30], [at(0.435), 0.93 * H, 130], [at(0.57), 0.94 * H, 40], [at(0.57), 0.645 * H, 20]], [[at(0.6), 0.645 * H, 20], [at(0.6), 0.94 * H, 40], [at(0.92), 0.935 * H, 40], [at(0.92), 0.645 * H, 20]], [[at(0.955), 0.645 * H, 20], [at(0.955), 0.935 * H, 30], [L - 300, 0.92 * H, 80], [L - 210, 0.66 * H, 60]]];
      lines.push([[at(0.585), 0.63 * H], [at(0.585), sill + 90]], [[at(0.22), 0.61 * H], [at(0.22), sill + 90]]);
      break;
    case 'MPV':
      top = [[30, 540, 160], [80, 0.47 * H, 180], [at(-0.02), 0.575 * H, 400], [at(0.06), 0.605 * H, 200], [at(0.32), 0.955 * H, 500], [at(0.6), H, 900], [L - 380, 0.975 * H, 220], [L - 170, 0.94 * H, 120], [L - 60, 0.55 * H, 200], [L - 20, 540, 160]];
      glass = [[[at(0.17), 0.6 * H, 30], [at(0.35), 0.915 * H, 160], [at(0.47), 0.93 * H, 40], [at(0.47), 0.6 * H, 20]], [[at(0.5), 0.6 * H, 20], [at(0.5), 0.93 * H, 40], [at(0.86), 0.93 * H, 40], [at(0.86), 0.6 * H, 20]], [[at(0.89), 0.6 * H, 20], [at(0.89), 0.93 * H, 40], [L - 290, 0.905 * H, 90], [L - 200, 0.63 * H, 70]]];
      lines.push([[at(0.485), 0.585 * H], [at(0.485), sill + 90]], [[at(0.875), 0.585 * H], [at(0.875), 760]], [[at(0.5), 0.5 * H], [L - 260, 0.5 * H]]);
      break;
    case 'Van':
      top = [[30, 560, 120], [60, 0.42 * H, 160], [at(-0.1), 0.52 * H, 300], [at(-0.02), 0.555 * H, 200], [at(0.16), 0.93 * H, 340], [at(0.3), H, 500], [L - 160, 0.99 * H, 160], [L - 50, 0.6 * H, 200], [L - 20, 520, 120]];
      glass = [[[at(0.06), 0.55 * H, 30], [at(0.19), 0.86 * H, 110], [at(0.3), 0.87 * H, 40], [at(0.3), 0.55 * H, 20]], [[at(0.35), 0.55 * H, 30], [at(0.35), 0.87 * H, 40], [at(0.68), 0.87 * H, 40], [at(0.68), 0.55 * H, 30]], [[at(0.72), 0.55 * H, 30], [at(0.72), 0.87 * H, 40], [L - 210, 0.87 * H, 50], [L - 170, 0.55 * H, 40]]];
      lines.push([[at(0.325), 0.93 * H], [at(0.325), sill + 60]], [[at(0.7), 0.93 * H], [at(0.7), sill + 60]], [[at(0.72), 0.44 * H], [L - 180, 0.44 * H]]);
      break;
    case 'Pickup':
      top = [[30, 640, 110], [70, 0.57 * H, 130], [at(0.06), 0.62 * H, 300], [at(0.15), 0.63 * H, 120], [at(0.31), 0.965 * H, 330], [at(0.45), H, 500], [at(0.62), 0.975 * H, 180], [at(0.685), 0.66 * H, 50], [L - 60, 0.645 * H, 50], [L - 40, 640, 90]];
      glass = [[[at(0.225), 0.65 * H, 30], [at(0.34), 0.93 * H, 130], [at(0.43), 0.94 * H, 40], [at(0.43), 0.65 * H, 20]], [[at(0.455), 0.65 * H, 20], [at(0.455), 0.94 * H, 40], [at(0.59), 0.93 * H, 70], [at(0.63), 0.66 * H, 40]]];
      lines.push([[at(0.4425), 0.635 * H], [at(0.4425), sill + 90]], [[at(0.17), 0.62 * H], [at(0.17), sill + 90]], [[at(0.665), 0.65 * H], [at(0.665), sill + 90]]);
      break;
    case 'Commercial': {
      const cab = F + 780;
      top = [[25, 700, 80], [40, 1080, 200], [240, H * 0.93, 260], [430, H, 200], [cab, H, 90], [cab + 20, 640, 10], [cab + 110, 640, 10], [cab + 110, 1500, 25], [cab + 190, 1500, 25], [cab + 190, 1130, 5], [L - 20, 1130, 25], [L - 20, 640, 20]];
      glass = [[[250, 1190, 40], [410, H * 0.91, 110], [cab - 170, H * 0.91, 50], [cab - 170, 1190, 40]]];
      lines.push([[cab - 110, H * 0.93], [cab - 110, 720]], [[cab + 110, 830], [L - 20, 830]], [[(cab + L) / 2 + 60, 1100], [(cab + L) / 2 + 60, 830]]);
      break;
    }
  }

  // Underside with wheel arches, drawn back to front.
  const arch = wr + 55;
  const large = wr > sill ? 1 : 0;
  const dx = Math.sqrt(Math.max(arch ** 2 - (sill - wr) ** 2, 0));
  const upper = path([[45, sill + 40, 40], ...top, [L - 45, sill + 40, 40], [L - 60, sill, 0], [60, sill, 0]]);
  // Cut the closing line and replace it with arches.
  const base = upper.slice(0, upper.lastIndexOf('L'));
  const under = `L${f(R + dx)} ${f(sill)}A${arch} ${arch} 0 ${large} 1 ${f(R - dx)} ${f(sill)}L${f(F + dx)} ${f(sill)}A${arch} ${arch} 0 ${large} 1 ${f(F - dx)} ${f(sill)}L60 ${f(sill)}Z`;

  return {
    body: flip(base + under, y),
    glass: glass.map((g) => flip(path(g), y)),
    lines: lines.map((l) => flip(path(l, false), y)),
    wheels: [F, R].map((cx) => ({ cx: f(cx), cy: f(H - wr), r: wr })),
    length: L,
    height: H,
  };
}

/** Points above are written as heights above ground. SVG measures down from the top. */
function flip(d: string, y: (h: number) => number): string {
  return d.replace(/([MLQA])([^MLQAZ]*)/g, (_, c: string, args: string) => {
    const n = args.trim().split(/\s+/).map(Number);
    if (c === 'A') return `A${n[0]} ${n[1]} 0 ${n[3]} 0 ${n[5]} ${f(y(n[6]!))}`;
    return c + n.map((v, i) => (i % 2 ? f(y(v)) : v)).join(' ');
  });
}
