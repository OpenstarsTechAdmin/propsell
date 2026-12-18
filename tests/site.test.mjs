// Static checks for the marketing website: routes, app links, netlify config
// and a clean Vite-only tree (no Angular leftovers).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { access, readFile } from 'node:fs/promises'
import { monthlyTokens } from '../src/lib/pricing.ts'

const exists = (url) =>
  access(url).then(() => true, () => false)

const read = (url) => readFile(url, 'utf8')

const PAGES = {
  '/': 'Home',
  '/product': 'Product',
  '/learn': 'Learn',
  '/platform': 'Platform',
  '/pricing': 'Pricing',
  '/support': 'Support',
  '/company': 'Company',
}
const pageFiles = [
  ...Object.values(PAGES).map((name) => `src/pages/${name}.tsx`),
  'src/pages/Legal.tsx',
  'src/components/Layout.tsx',
]

test('every page route is registered inside the shared layout', async () => {
  const app = await read(new URL('../src/App.tsx', import.meta.url))
  assert.match(app, /<Route element={<Layout \/>}>/)
  for (const [path, name] of Object.entries(PAGES)) {
    assert.match(app, new RegExp(`path="${path}"\\s+element={<${name} />}`), `${path} missing`)
  }
  assert.match(app, /path="\/privacy"\s+element={<Privacy/)
  assert.match(app, /path="\/terms"\s+element={<Terms/)
  assert.match(app, /path="\/contact"\s+element={<Navigate to="\/support"/)
  for (const file of pageFiles) {
    assert.equal(await exists(new URL(`../${file}`, import.meta.url)), true, `${file} missing`)
  }
})

test('Sign in and Start free go straight to the app login, not internal routes', async () => {
  for (const file of pageFiles) {
    const src = await read(new URL(`../${file}`, import.meta.url))
    assert.doesNotMatch(src, /(to|href)="\/(login|signup|signin)"/, `${file} has an internal auth link`)
  }
  const lib = await read(new URL('../src/lib/app.ts', import.meta.url))
  assert.match(lib, /LOGIN_URL = `\$\{APP_URL\}\/login`/)
  const layout = await read(new URL('../src/components/Layout.tsx', import.meta.url))
  assert.match(layout, /href=\{LOGIN_URL\}/)
  const app = await read(new URL('../src/App.tsx', import.meta.url))
  assert.doesNotMatch(app, /signin/i)
})

test('APP_URL defaults to the app host and the contact email is set', async () => {
  const lib = await read(new URL('../src/lib/app.ts', import.meta.url))
  assert.match(lib, /'https:\/\/app\.propsell\.si'/)
  assert.match(lib, /CONTACT_EMAIL = 'tech@openstars\.in'/)
  for (const file of ['src/pages/Legal.tsx', 'src/components/Layout.tsx']) {
    assert.match(await read(new URL(`../${file}`, import.meta.url)), /CONTACT_EMAIL/, file)
  }
})

test('netlify.toml has the SPA fallback and no /api proxy', async () => {
  const toml = await read(new URL('../netlify.toml', import.meta.url))
  assert.match(toml, /from = "\/\*"/)
  assert.match(toml, /to = "\/index\.html"/)
  assert.match(toml, /status = 200/)
  assert.doesNotMatch(toml, /\/api/)
})

test('app-only paths redirect to app.propsell.si before the SPA fallback', async () => {
  const toml = await read(new URL('../netlify.toml', import.meta.url))
  const appPaths = [
    '/login',
    '/signup',
    '/loading',
    '/connect',
    '/settings',
    '/analytics',
    '/chat',
    '/chat/*',
    '/notifications',
    '/notifications/*',
  ]
  for (const path of appPaths) {
    assert.equal(toml.includes(`from = "${path}"`), true, `${path} redirect missing`)
  }
  assert.match(toml, /to = "https:\/\/app\.propsell\.si\/chat\/:splat"/)
  assert.match(toml, /to = "https:\/\/app\.propsell\.si\/notifications\/:splat"/)
  assert.ok(
    toml.indexOf('from = "/login"') < toml.indexOf('from = "/*"'),
    'app redirects must come before the SPA fallback',
  )
  assert.ok(
    toml.indexOf('from = "/contact"') < toml.indexOf('from = "/*"'),
    '/contact must redirect to /support before the SPA fallback',
  )
})

test('pricing calculator matches the brief example', () => {
  // 20 groups, 25 messages a day, Manual: 1,350 tokens, 44 months covered by a 60,000 deal.
  assert.equal(monthlyTokens(20, 25, 0, 20), 1350)
  assert.equal((60000 / monthlyTokens(20, 25, 0, 20)).toFixed(0), '44')
  assert.ok(monthlyTokens(20, 25, 1, 20) > 1350)
  assert.equal(monthlyTokens(20, 25, 2, 20), monthlyTokens(20, 25, 1, 20) + 200)
})

test('no Angular prototype files remain', async () => {
  assert.equal(await exists(new URL('../angular.json', import.meta.url)), false)
  assert.equal(await exists(new URL('../tailwind.config.js', import.meta.url)), false)
  assert.equal(await exists(new URL('../src/app', import.meta.url)), false)
})
