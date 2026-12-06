// Static checks for the marketing website: routes, app links, netlify config
// and a clean Vite-only tree (no Angular leftovers).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { access, readFile } from 'node:fs/promises'

const exists = (url) =>
  access(url).then(() => true, () => false)

const read = (url) => readFile(url, 'utf8')

const pageFiles = ['src/pages/Landing.tsx', 'src/pages/Legal.tsx', 'src/pages/Contact.tsx']

test('all four routes are registered', async () => {
  const app = await read(new URL('../src/App.tsx', import.meta.url))
  assert.match(app, /path="\/"\s+element={<Landing/)
  assert.match(app, /path="\/privacy"\s+element={<Privacy/)
  assert.match(app, /path="\/terms"\s+element={<Terms/)
  assert.match(app, /path="\/contact"\s+element={<Contact/)
  for (const file of pageFiles) {
    assert.equal(await exists(new URL(`../${file}`, import.meta.url)), true, `${file} missing`)
  }
})

test('Sign-in / Create-account links point at APP_URL, not internal routes', async () => {
  for (const file of pageFiles) {
    const src = await read(new URL(`../${file}`, import.meta.url))
    assert.doesNotMatch(src, /to="\/(login|signup)"/, `${file} has an internal auth link`)
    assert.doesNotMatch(src, /href="\/(login|signup)"/, `${file} has an internal auth link`)
  }
  const landing = await read(new URL('../src/pages/Landing.tsx', import.meta.url))
  assert.match(landing, /\$\{APP_URL\}\/login/)
  assert.match(landing, /\$\{APP_URL\}\/signup/)
  assert.match(landing, /import \{ APP_URL \} from/)
})

test('APP_URL defaults to the app host', async () => {
  const lib = await read(new URL('../src/lib/app.ts', import.meta.url))
  assert.match(lib, /'https:\/\/app\.propsell\.si'/)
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
})

test('no Angular prototype files remain', async () => {
  assert.equal(await exists(new URL('../angular.json', import.meta.url)), false)
  assert.equal(await exists(new URL('../tailwind.config.js', import.meta.url)), false)
  assert.equal(await exists(new URL('../src/app', import.meta.url)), false)
})

test('the contact email is present', async () => {
  const contact = await read(new URL('../src/pages/Contact.tsx', import.meta.url))
  assert.match(contact, /tech@openstars\.in/)
  const legal = await read(new URL('../src/pages/Legal.tsx', import.meta.url))
  assert.match(legal, /tech@openstars\.in/)
})
