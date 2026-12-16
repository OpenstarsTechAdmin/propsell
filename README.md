# Propsell website

The public marketing site for [Propsell](https://propsell.si): home, product, learn,
platform, pricing, support, company, privacy policy and terms of service. The app itself lives on a separate deployment at
**https://app.propsell.si**; this repo only links to it.

Vite + React 19 + TypeScript + Tailwind v4.

## Commands

- `npm install`
- `npm run dev` — Vite on port **5174**
- `npm run build` — `tsc -b && vite build` (also the typecheck)
- `npm run lint` — `oxlint`
- `npm test` — `node --test tests/` (static route/redirect checks)
- `npm run preview`

## Pages

| Route | File |
|---|---|
| `/` | `src/pages/Home.tsx` |
| `/product` | `src/pages/Product.tsx` |
| `/learn` | `src/pages/Learn.tsx` |
| `/platform` | `src/pages/Platform.tsx` |
| `/pricing` | `src/pages/Pricing.tsx` |
| `/support` | `src/pages/Support.tsx` (FAQ + email contact; `/contact` 301s here) |
| `/company` | `src/pages/Company.tsx` |
| `/privacy` | `src/pages/Legal.tsx` (`Privacy`) |
| `/terms` | `src/pages/Legal.tsx` (`Terms`) |

Every page renders inside `src/components/Layout.tsx` (header with the centred logo,
footer with the disclaimer and legal links); shared pieces are in
`src/components/ui.tsx`.

Sign-in and create-account links point at `VITE_APP_URL` (default
`https://app.propsell.si`). Set it in `.env` for local testing; `.env.example`
documents it.

## Deploy

Netlify builds this repo and serves it on **propsell.si** (apex). The app is a
different Netlify site serving `app.propsell.si` from the backend repo's
`frontend/`. `netlify.toml` has the build command, `dist` publish directory and
the SPA fallback.

Old apex app links still work: `/login`, `/signup`, `/loading`, `/connect`,
`/settings`, `/analytics`, `/chat*` and `/notifications*` 301 to
`app.propsell.si` with the path and query intact.

`.github/workflows/ci.yml` runs `npm ci`, build, lint and `npm test` on pull
requests and pushes to `main`.

## Conventions

- Tailwind v4 is configured in `src/index.css` via `@theme` (palette `brand-*` with
  `brand-600` = `#004aad`, the logo blue; Poppins). Do **not** add a `tailwind.config.js`.
- Style: white background, black text, `#004aad` for buttons and highlighted headline
  words. No dark mode or emoji icons. Motion is limited to scroll reveal (`data-reveal`,
  `data-stagger`, observed in `Layout.tsx`, CSS in `index.css`), hover lift, the Product
  demo and the two live AI panels in `src/components/AiDemo.tsx` (Home hero: messages →
  Rahaa reads → lead, listing, match; Product: a sample Rahaa chat that types and cites
  records). Both loop only while on screen, keep a fixed height so the page never jumps,
  are labelled as samples, and show their final state under `prefers-reduced-motion`.
- Content must match the shipped app. Tokens, the pricing calculator, referrals,
  Semi-auto/Autonomous as features, store badges, social links and usage statistics are
  held back until they are real; the Company page names the three stages as the vision.
- `src/lib/app.ts` holds `APP_URL`, `CONTACT_EMAIL` and `OPENSTARS_URL` (the Company
  page shows the Openstars link only once that is set).
- The logo assets are `public/logo-full.png`, `public/logo-full-white.png` (footer, on black), `public/logo-mark.png`, `public/favicon.png` and `public/apple-touch-icon.png`, trimmed and resized from the 6250 px brand PNGs (not committed).
- Copy lives in the page components; there is no CMS.
