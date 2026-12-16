# PropSell website

The public marketing site for [PropSell](https://propsell.si): home, privacy policy,
terms of service and contact. The app itself lives on a separate deployment at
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
| `/` | `src/pages/Landing.tsx` |
| `/privacy` | `src/pages/Legal.tsx` (`Privacy`) |
| `/terms` | `src/pages/Legal.tsx` (`Terms`) |
| `/contact` | `src/pages/Contact.tsx` |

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

- Tailwind v4 is configured in `src/index.css` via `@theme` (palette `brand-*`,
  `night-*`, Poppins). Do **not** add a `tailwind.config.js`.
- The logo assets are `public/logo-full.png` (light), `public/logo-full-white.png` (dark mode), `public/logo-mark.png`, `public/favicon.png` and `public/apple-touch-icon.png`, trimmed and resized from the 6250 px brand PNGs (not committed). `PropsellLogo` swaps the light/dark logo with the `dark` class.
- Copy and contact details live in the page components; there is no CMS.
