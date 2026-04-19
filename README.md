# RTO Fixer

A frontend SaaS web app that helps Indian D2C brands reduce Return-to-Origin (RTO) losses by predicting which orders will fail before shipping.

## Tech stack

- **Vite** + **React 18** — fast dev/build
- **React Router DOM v6** — client-side routing
- **Tailwind CSS 3** — styling
- **Framer Motion** — animations
- **Recharts** — dashboard charts
- **PapaParse** — CSV parsing
- **Lucide React** — icons

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview production build
```

## Pages

- **`/`** Home — Hero, inline checker, problem cards, how-it-works, savings calculator
- **`/checker`** RTO Checker — Manual entry + CSV bulk upload with full risk breakdown
- **`/dashboard`** Dashboard — KPIs, area chart, COD pie, tier RTO bars, top-risky-cities, recent orders
- **`/insights`** Insights — 4-section playbook (Why COD fails / Tier 2-3 / Fake patterns / 7-step fix)
- **`/about`** About — Brand story, principles, numbers

## Risk scoring engine

Located at `src/utils/riskScoring.js`. Pure rule-based scorer:

| Signal | Points |
|--------|--------|
| COD payment | +35 |
| New customer | +20 |
| Invalid phone | +15 |
| Order value > ₹3000 | +10 |
| Tier 1 city | +5 |
| Tier 2 city | +15 |
| Tier 3 / unknown city | +25 |
| Risky pincode (sample list) | +20 |

Capped at 100. Levels: Low (0–39) · Medium (40–69) · High (70–100).

## CSV format

Expected headers (case-flexible — both `firstName` and `First Name` work):

```
firstName, phone, address, pincode, city, state, country, orderValue, paymentType, customerType
```

A sample CSV is downloadable from the Checker page.

## Deploy to Vercel

This project is Vercel-ready. Either:

1. **Import the repo** on Vercel — framework preset is auto-detected as Vite.
2. **CLI**: `npm i -g vercel && vercel`

The included `vercel.json` rewrites all routes to `/` so the SPA router handles them.

## Design system

- **Theme**: White (#FAFAF7) + Black (#0A0A0A) + Flame Orange (#FF5A1F)
- **Display font**: Montserrat (700–900)
- **Body font**: Plus Jakarta Sans
- **Mono**: JetBrains Mono

---

Built for Indian D2C brands who lose money to RTO every month.
