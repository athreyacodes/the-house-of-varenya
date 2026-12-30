# The House of Varenya

Coming-soon landing page for [The House of Varenya](https://thehouseofvarenya.com), an upcoming online silk saree brand from Bangalore.

This is a static Angular site. There is no backend, shop, login, form, or analytics.

## Run locally

```bash
npm start
```

Then open `http://localhost:4200`.

## Build

```bash
npm ci
npm run build
```

Static files are written to `dist/the-house-of-varenya/browser`. That folder is what Cloudflare Pages publishes.

## Where to change brand details

| What | Where |
| --- | --- |
| Colours and fonts | CSS custom properties at the top of [`src/styles.scss`](src/styles.scss) |
| Tagline, intro, email, Instagram, SEO copy | [`src/app/brand.ts`](src/app/brand.ts) |
| Matching title, description, Open Graph, and JSON-LD in the HTML shell | [`src/index.html`](src/index.html) |
| Social share image | [`public/og-image.jpg`](public/og-image.jpg) (1200×630) |
| Favicon and app icons | [`public/favicon.svg`](public/favicon.svg) and the PNG files in `public/` |

If you change the tagline, description, or contact details, update both `src/app/brand.ts` and `src/index.html` so the prerendered HTML stays in sync.

## Hosting

The site is hosted on Cloudflare Pages:

- Preview/production URL: `https://the-house-of-varenya.pages.dev`
- Custom domain (after nameservers move to Cloudflare): `https://thehouseofvarenya.com`

This Pages project currently uses Direct Upload. To publish a new build:

```bash
npm ci
npm run build
npx wrangler pages deploy dist/the-house-of-varenya/browser --project-name the-house-of-varenya
```

Git-based automatic deploys need the Cloudflare Workers and Pages GitHub app connected to `athreyacodes/the-house-of-varenya`. Direct Upload projects cannot be converted to Git later; create a new Pages project if you want Git integration.

## Screenshots

Desktop and mobile screenshots are in [`docs/`](docs/).

## Lighthouse

Local mobile Lighthouse against the static build scored 100 for Performance, Accessibility, Best Practices, and SEO. Transfer size of the initial JS/CSS bundle is about 69 KB. Uncompressed Angular runtime files are larger than 150 KB; the ~150 KB page-weight target is met on the compressed transfer.
