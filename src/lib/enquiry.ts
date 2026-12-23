import { money } from './format.ts';

export interface EnquiryVehicle { make: string; model: string; year: number; price: number; slug: string }

export const whatsappMessage = (v: EnquiryVehicle, origin: string) =>
  [
    'Hello Compass Motors, I would like to ask about this vehicle:',
    `${v.make} ${v.model} (${v.year})`,
    `Displayed price: ${money(v.price)}`,
    `Page: ${origin}/vehicles/${v.slug}`,
  ].join('\n');

export const whatsappUrl = (number: string, message: string) =>
  /^\d{8,15}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;

/** Accepts local (07x xxx xxxx) and international numbers, with common separators. */
export const isPhone = (s: string) => /^\+?[\d\s().-]+$/.test(s.trim()) && /^\d{9,15}$/.test(s.replace(/\D/g, ''));
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
