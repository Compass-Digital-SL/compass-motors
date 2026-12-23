const number = new Intl.NumberFormat('en-US');

export const money = (n: number) => `LKR ${number.format(Math.round(n))}`;
/** 18500000 becomes "18.5M", for tight spaces. */
export const shortMoney = (n: number) => `LKR ${+(n / 1e6).toFixed(2)}M`;
export const km = (n: number) => `${number.format(n)} km`;
export const mm = (n: number) => `${number.format(n)} mm`;
export const engine = (cc: number | null) => (cc === null ? 'Electric motor' : `${number.format(cc)} cc`);
export const vehicleName = (v: { make: string; model: string }) => `${v.make} ${v.model}`;
