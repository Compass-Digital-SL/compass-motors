/**
 * Everything specific to the business lives here.
 * Empty strings mean "not supplied yet": the site then shows a clear placeholder
 * instead of a made-up number, address or link.
 */
interface SiteConfig {
  name: string; concept: string; tagline: string; description: string;
  demo: boolean;
  contact: { phone: string; email: string; address: string; hours: string };
  whatsapp: string; formEndpoint: string;
  social: Record<string, string>;
  currency: { code: 'LKR'; locale: string };
  seo: { titleSuffix: string; defaultTitle: string; locale: string };
}

export const site: SiteConfig = {
  name: 'Compass Motors',
  concept: 'Motorhaus',
  tagline: 'Find your next drive.',
  description:
    'Discover carefully selected vehicles, explore every detail, and find the right vehicle for your next chapter.',

  /** While true, the demo notice and "Demo listing" labels are shown. */
  demo: true,

  contact: {
    phone: '', // e.g. '+94 11 000 0000'
    email: '',
    address: '',
    hours: '',
  },

  /** International format, digits only, e.g. '94700000000'. */
  whatsapp: '',

  /** URL that accepts a JSON POST. While empty, forms validate but send nothing and say so. */
  formEndpoint: '',

  social: { Facebook: '', Instagram: '', YouTube: '', TikTok: '' },

  currency: { code: 'LKR', locale: 'en-LK' },

  seo: {
    titleSuffix: 'Compass Motors',
    defaultTitle: 'Compass Motors | Find your next drive',
    locale: 'en_LK',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Our Vehicles', href: '/vehicles' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
] as const;
