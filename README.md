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
| `/support` | `src/pages/Support.tsx` (FAQ search, query box, Contact support; `/contact` 301s here) |
| `/company` | `src/pages/Company.tsx` |
| `/privacy` | `src/pages/Legal.tsx` (`Privacy`) |
| `/terms` | `src/pages/Legal.tsx` (`Terms`) |

Every page renders inside `src/components/Layout.tsx` (header with the centred logo,
footer with the disclaimer and legal links, and the floating "Start free" button).
`src/components/CtaBand.tsx` is the shared closing band.

Sign in, Start free, Claim free tokens, Get referral link and Contact support all
link to `LOGIN_URL` (`VITE_APP_URL` + `/login`, default
`https://app.propsell.si/login`), where the OTP sign-in happens. The site has no sign-in
page of its own. The App Store and Google Play buttons point to `#` until the store
listings exist.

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
- Copy follows the brief (`Propsell Website.docx` wording, `Propsell Website.html` for
  page structure and the demo, calculator and mode tabs). The visual style follows the
  Stitch "Custom Website Redesign" project: flat white and light grey-blue bands, thin
  `#e2e8f0` borders, 6 px buttons, 10–12 px cards, small blue section labels, no shadows
  or gradients. Page heroes stay centred (Stitch left-aligns them). Figures from the brief
  (10 hrs, ₹60,000, 70%…) are shown without the brief's brackets.
- Styles live in `src/site.css` (inside `@layer components` so Tailwind utilities on the
  legal pages still win). Motion is a subtle `.rv` scroll reveal, `.cu` counters (both
  observed in `Layout.tsx`), the Product demo video (`public/product-demo.mp4` and `-poster.jpg`, H.264 1440 px, compressed with ffmpeg from the 2880 px master; loads near the screen, plays muted while visible, sound and replay buttons) and the phone mockups in `src/components/Phone.tsx`: a WhatsApp group
  filling up (Home) and the Propsell app's Feed tab with match alerts dropping in as push
  banners (Platform). Platform also shows the web app's Workspace in a browser window
  (header tabs, WhatsApp Connected, Records Feed cards, Rahaa answering a question). The app screen follows the mobile app (Records Feed, search, filter
  pills, `NotificationRow`-style rows, bottom tabs), and push text follows
  `push_service.py`. Loops run only while on screen; under `prefers-reduced-motion` they
  show the final frame.
- The pricing estimate is `src/lib/pricing.ts` (`npm test` checks the brief's example:
  20 groups, 25 messages, Manual = 1,350 tokens, 44 months).
- `src/lib/app.ts` holds `APP_URL`, `CONTACT_EMAIL` and `OPENSTARS_URL` (the Company
  page shows the Openstars link only once that is set).
- The logo assets are `public/logo-full.png`, `public/logo-full-white.png` (unused now; kept for dark backgrounds), `public/logo-mark.png`, `public/favicon.png` and `public/apple-touch-icon.png`, trimmed and resized from the 6250 px brand PNGs (not committed).
- Copy lives in the page components; there is no CMS.
