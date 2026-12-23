export interface Estimate {
  financed: number;
  monthly: number;
}

/**
 * Standard reducing-balance instalment. With no rate, the result is the financed
 * amount divided by the number of months, before any interest or fees.
 */
export function estimate(price: number, down: number, months: number, annualRate = 0): Estimate | null {
  if (![price, down, months, annualRate].every(Number.isFinite)) return null;
  if (price <= 0 || down < 0 || down >= price || months < 1 || annualRate < 0) return null;
  const financed = price - down;
  const r = annualRate / 100 / 12;
  const monthly = r === 0 ? financed / months : (financed * r) / (1 - (1 + r) ** -months);
  return { financed, monthly };
}
