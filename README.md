# WeekMark

See your life in 4,000 weeks. A static site that turns a birthday into a grid of weeks and counts what's left: weekends, summers, free time, and days with the people you love.

Everything runs in the browser. There is no backend, database or external API.

## Commands

```sh
npm install
npm run dev        # development server
npm test           # unit tests (Vitest)
npm run typecheck
npm run build      # client build, server build, then prerender to dist/
npm run preview    # serve dist/
```

## How it fits together

- `src/lib/dates.ts`, `life.ts`, `people.ts`: calendar, week, free time and visit math. Pure functions with tests beside them.
- `src/lib/share.ts`: share link format. Links hold birth month and year only, and never any typed text.
- `src/lib/grid.ts`, `poster.ts`: canvas drawing, shared by the page and the 1080 x 1350 poster.
- `src/guides.ts`: the list of guides and their questions. FAQ structured data comes from the same text the page shows.
- `src/lib/guideMath.ts`: the calculations behind the guide tables and the weekend counter, with tests.
- `src/routes.ts`: page titles and descriptions. The prerender step and the sitemap both read this list.
- `scripts/prerender.mjs`: writes one HTML file per route, plus `404.html`, `sitemap.xml` and `robots.txt`.
- `scripts/og-image.html`: source of `public/og.png`.

## Deploying

`vercel.json` is set up for Vercel. Canonical URLs, the sitemap and Open Graph tags use, in order:

1. `SITE_URL`, for example `https://example.com`
2. `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets during builds
3. `https://life-in-weeks-lab.vercel.app`

Turn on Web Analytics in the Vercel project to collect page views. Query strings are removed before anything is sent.

## Before turning on AdSense

Ad scripts read the full page address, and shared links carry entries in the query string. The privacy page says advertisers don't get those entries, so remove the query string from the address before any ad script loads. Set up a consent message for visitors in the EEA, UK and Switzerland first as well.
