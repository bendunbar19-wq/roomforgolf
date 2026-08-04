# Product data schema

All product data lives in [`products.js`](./products.js) as plain ES modules so that **both** the
site (build-time Astro pages) and the recommendation engine import the same source of truth.

> ⚠️ **SEED DATA — verify before production.** Prices, space requirements, and especially
> software-compatibility pairings are illustrative 2026 estimates. Confirm every value against
> current manufacturer/retailer sources, and confirm affiliate terms (rate, cookie, network)
> against each program's dashboard, before you rely on them.

## `LMS` — launch monitors

| field | type | notes |
|---|---|---|
| `id` | string | URL slug + join key |
| `name`, `brand` | string | |
| `price` | number | canonical USD (MAP-governed, so mostly uniform across retailers) |
| `tech` | `"radar" \| "photometric" \| "hybrid"` | |
| `placement` | `"behind" \| "side" \| "overhead"` | **drives the space math** |
| `minCeiling` | number (ft) | full-swing clearance |
| `minDepth` | number (ft) | room length this placement needs |
| `clubData` | `"none" \| "limited" \| "full"` | |
| `accuracy` | 1–5 | |
| `platforms` | string[] | `windows \| mac \| tablet` |
| `software` | string[] | ids into `SOFTWARE` it is compatible with |
| `affiliate` | boolean | `false` = dealer-direct, **no commission path** |
| `tier` | `budget \| mid \| premium \| elite` | |
| `editorial` | `{ verdict, pros[], cons[] }` | **[PLACEHOLDER]** — your own hands-on words |

## Other tables
- `SOFTWARE` — `{ name, price, model, platforms[], note }` (GSPro is Windows-only)
- `SCREENS` — `{ id, name, price, minWidth, quality }`
- `MATS` — `{ id, name, price, quality }`
- `PROJ` — `{ standard, short }` each `{ id, name, price }`
- `PC` — the Windows mini-PC added when GSPro is chosen without an owned PC
- `RETAILERS` — affiliate programs shown as commission chips
- `BEST_LISTS` — curated inputs for the programmatic `/best/[slug]` pages
- `COMPARISONS` — curated pairs for the programmatic `/compare/[pair]` pages

## Updating data (see README for the full workflow)
- **Prices / links / availability:** pull from affiliate-network product feeds (Impact, CJ,
  ShareASale/Awin, AvantLink) — do **not** scrape retailer HTML.
- **Specs / compatibility:** curate here; refresh quarterly / on new-model release with an
  agent-assisted, human-reviewed diff.
