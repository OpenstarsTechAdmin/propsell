# Propsell website

The public marketing site for [Propsell](https://propsell.si): home, product, learn,
platform, pricing, support, company, sign in, privacy policy and terms of service. The app itself lives on a separate deployment at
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
| `/support` | `src/pages/Support.tsx` (FAQ search, query box, Contact support; `/contact` 301s here) |
| `/company` | `src/pages/Company.tsx` |
| `/signin` | `src/pages/Signin.tsx` (checks the phone number, then continues to the app login) |
| `/privacy` | `src/pages/Legal.tsx` (`Privacy`) |
| `/terms` | `src/pages/Legal.tsx` (`Terms`) |

Every page renders inside `src/components/Layout.tsx` (header with the centred logo,
footer with the disclaimer and legal links, and the floating "Start free" button).
`src/components/CtaBand.tsx` is the shared closing band.

Sign in, Start free and the store buttons open `/signin`, which sends a valid phone
number on to `VITE_APP_URL/login` (default `https://app.propsell.si`), where the OTP is
sent and checked. Set it in `.env` for local testing; `.env.example`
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
- Design and copy follow the brief: `Propsell Website.html` (layout, classes, mockups)
  and `Propsell Website.docx` (wording). Where both cover an element the docx wording
  wins; bracketed values such as `[10 hrs]` are the brief's placeholders, kept until real
  figures replace them. No black backgrounds: the mockup's black blocks are brand blue
  (`.dk`, `.tot`, `.match`) and the footer is light grey.
- Styles live in `src/site.css` (ported from the mockup, inside `@layer components` so
  Tailwind utilities on the legal pages still win). Motion: `.rv` scroll reveal and `.cu`
  counters (observed in `Layout.tsx`), the phone feed, floating badges, the Product demo
  and mode tabs; all off under `prefers-reduced-motion`.
- The pricing estimate is `src/lib/pricing.ts` (`npm test` checks the brief's example:
  20 groups, 25 messages, Manual = 1,350 tokens, 44 months).
- `src/lib/app.ts` holds `APP_URL`, `CONTACT_EMAIL` and `OPENSTARS_URL` (the Company
  page shows the Openstars link only once that is set).
- The logo assets are `public/logo-full.png`, `public/logo-full-white.png` (Sign in panel, on blue), `public/logo-mark.png`, `public/favicon.png` and `public/apple-touch-icon.png`, trimmed and resized from the 6250 px brand PNGs (not committed).
- Copy lives in the page components; there is no CMS.
