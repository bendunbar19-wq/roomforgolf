# SimStack — golf-simulator comparison site (Astro scaffold)

A fast, SEO-friendly, brand-neutral comparison site with a live **Build My Sim** configurator.
Built with [Astro](https://astro.build) (content + speed + programmatic pages) and a single React
island for the interactive tool. The recommendation engine is shared between the tool and the data layer.

> This is a **scaffold**. Product data is illustrative seed data, and all voice/trust copy is a
> clearly-marked `[PLACEHOLDER]` for you to rewrite. Nothing here should go live unedited.

## Quick start

```bash
cd simstack-site
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to ./dist
npm run preview    # preview the production build
```

Requires Node 18+ (you have 24 — fine).

## Project structure

```
src/
  data/products.js     ← ALL product data (single source of truth) + schema.md
  lib/engine.js        ← recommendation engine (shared by the tool + build)
  components/Configurator.jsx  ← the React island (Build My Sim)
  layouts/Base.astro   ← header, nav, footer, affiliate-disclosure strip, theme toggle
  styles/global.css    ← design tokens (pine/brass/paper) + all component styles
  pages/
    index.astro                 ← home (hero + configurator + shortlists)
    configurator.astro          ← standalone tool page
    launch-monitors/            ← index + [id].astro (auto-generated review per monitor)
    compare/[pair].astro        ← auto-generated head-to-head pages (from COMPARISONS)
    best/[slug].astro           ← auto-generated shortlists (from BEST_LISTS)
    about / methodology / how-we-make-money / contact / privacy  ← TRUST pages (placeholders)
  content/guides/      ← Markdown guides (content collection) — starter is a placeholder
```

**Programmatic pages are generated from data.** Add a monitor to `LMS` and its review page, cards,
and configurator eligibility all appear automatically. Add a pair to `COMPARISONS` or a list to
`BEST_LISTS` to mint new comparison / shortlist pages.

## ✍️ Where to add YOUR voice (the placeholders)

Search the project for `[PLACEHOLDER]` and `EDIT:`. The trust layer is what you can't automate — it's the moat:

- `src/pages/about.astro` — **most important.** Your name, face, story, first-hand experience.
- `src/pages/methodology.astro` — how you rank (the bones are real; make them yours).
- `src/pages/how-we-make-money.astro` — affiliate disclosure (**legally required** — have someone review it).
- `src/pages/contact.astro`, `privacy.astro` — real contact + a real privacy policy before launch.
- `src/data/products.js` → each monitor's `editorial: { verdict, pros, cons }`.
- `src/content/guides/*.md` — rewrite with first-hand detail; add more guides as new files.
- `src/layouts/Base.astro` — brand name/logo, footer legal line.
- `astro.config.mjs` + `public/robots.txt` — set your real domain.

## Updating product data (do NOT scrape retailers)

Edit `src/data/products.js`. For an automated pipeline later:

- **Prices / availability / buy-links:** pull from **affiliate-network product feeds** — Impact, CJ,
  ShareASale/Awin, AvantLink all provide product catalogs/APIs to approved affiliates. This is the
  sanctioned, robust source. Scraping retailer HTML is fragile, bot-blocked, and can get your affiliate
  accounts terminated.
- **Specs / compatibility:** curate in `products.js`; refresh quarterly / on new-model release. A
  scheduled agent can research changes and hand you a **diff to approve** — keep a human review gate,
  because wrong specs = wrong recommendations = lost trust.
- Replace the retailer chips with your **real affiliate deep-links** per SKU per network once approved.

## Deploy (hosting is free; you only pay for a domain)

**Recommended: Cloudflare Pages** (free, fast). Netlify and Vercel are equally fine.

1. Push this folder to a GitHub repo.
2. Cloudflare Pages → *Create project* → connect the repo.
3. Build command: `npm run build` · Output directory: `dist` · Framework preset: **Astro**.
4. You immediately get a free `your-project.pages.dev` URL to test.

**Domain (~$10–12/yr, the only real cost):** buy from **Cloudflare Registrar** (at-cost), Porkbun, or
Namecheap. Then add it as a custom domain in Cloudflare Pages and update `SITE` in `astro.config.mjs`
and the sitemap URL in `public/robots.txt`. A real domain (not `*.pages.dev`) is required for trust.

## Notes
- Theme: light/dark auto (respects OS) with a manual toggle in the header.
- SEO: per-page titles/descriptions/canonical, a sitemap (`@astrojs/sitemap`), and Product JSON-LD on
  monitor pages. Consider adding real first-hand content + author bios to strengthen E-E-A-T.
- To upgrade to Astro 5 later: bump `astro` and `@astrojs/*`, then re-run `npm install`.
