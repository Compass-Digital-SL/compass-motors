# Compass Motors

Website for Compass Motors, a vehicle dealership concept for the Sri Lankan market (brand idea: Motorhaus). A Compass Digital portfolio project, built with Astro and TypeScript.

Live: https://compass-motors-eight.vercel.app

**This is a demonstration.** The 14 vehicles, their prices and the customer quotes are samples. The site says so, and it shows "To be added" wherever a real phone number, address or link is missing.

## Run it

Needs Node 22.12 or newer.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Work locally at http://localhost:4321 |
| `npm run build` | Build the static site into `dist` |
| `npm run preview` | Serve the built site |
| `npm test` | Unit tests: filters, finance sums, WhatsApp message, data checks |
| `npm run test:browser` | Browser checks against the running preview. Needs Chrome or Edge |
| `npm run check` | Type check |
| `npm run lint` | ESLint |

To run the browser checks on another address, set `BASE_URL`, for example to the live site.

## Where things are

| To change | Edit |
|---|---|
| Phone, email, address, hours, WhatsApp, social links, form address | `src/config/site.ts` |
| Vehicles | `src/data/vehicles.ts` |
| Vehicles picked out on the home page, FAQ, quotes, process | `src/data/content.ts` |
| Photos | `src/assets/photos`, with credits in `src/data/credits.json` |
| Colours, type, buttons, forms | `src/styles/global.css` |
| Enquiry rules, finance sums, filters | `src/lib` |

### Add or replace a vehicle

1. Put the photos in `src/assets/photos` as JPG, about 1600 px wide.
2. Copy a record in `src/data/vehicles.ts` and fill in every field. The type check reports anything missing.
3. Enter the real length, width, height and wheelbase in millimetres. The scale drawing is made from them.
4. If you remove a vehicle named in `homepage` in `src/data/content.ts`, choose another there. The build stops with "Unknown vehicle" if you forget.

The page, filters, sitemap and comparison update by themselves. Status is `Available`, `Reserved`, `Sold` or `Coming Soon`; sold vehicles lose their enquiry buttons.

## Before a real launch

1. Fill in `src/config/site.ts`. WhatsApp takes digits only, with the country code.
2. Set `formEndpoint` to a service that accepts a JSON `POST`. It receives `kind` (`vehicle`, `test-drive`, `finance`, `trade-in` or `contact`) and the form fields. It must validate again on the server, block spam and allow requests from the site's domain. Until it is set, forms check the details, send nothing and say so. Success appears only after a 2xx reply.
3. Replace every vehicle and photo with real stock.
4. Replace the sample quotes with verified reviews, or remove the section.
5. Write the company story in `src/pages/about.astro`, and have `privacy.astro` and `terms.astro` reviewed for the real business.
6. Remove the sample wording in `src/pages/index.astro` and `src/pages/vehicles/index.astro`, then set `demo: false` in `src/config/site.ts`. That removes the banner and the "Demo listing" labels. `demo` does not change the wording on those pages or the quotes.
7. If the domain changes, update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Deployment

Vercel builds every push to `main`. `vercel.json` sets clean URLs, caching and security headers. There are no environment variables.

## Photos

All photos come from Wikimedia Commons under CC0, CC BY or CC BY-SA licences. The `/credits` page lists each author, source and licence, and must stay while the photos do. Number plates and business names were covered on some of them; edited CC BY-SA photos stay under the same licence.

See `DESIGN.md` for the visual system.
