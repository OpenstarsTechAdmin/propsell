import { useEffect, useRef, useState } from 'react'

import { Card, CtaBand, H2, Hl, Lead, PageHero, Section, btn } from '../components/ui'
import { APP_URL } from '../lib/app'

const SAMPLE = [
  { text: 'Need 2 BHK Wakad, ready possession, under 85L', kind: 'Lead', chips: ['2 BHK', 'Wakad', 'Under ₹85L', 'Ready'] },
  { text: 'Good morning all', kind: null, chips: [] },
  { text: 'Ready 2 BHK Wakad, 82L, available now', kind: 'Listing', chips: ['2 BHK', 'Wakad', '₹82L', 'Available now'] },
  { text: 'Anyone with flats in Baner?', kind: null, chips: [] },
]

// Lead, then listing, then match: one reveal per step.
const STEP_MS = 900

function Demo() {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)

  // Start once when the demo scrolls into view; "Play again" bumps `run`.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun((r) => r || 1)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!run) return
    setStep(0)
    const timers = [1, 2, 3].map((n) => setTimeout(() => setStep(n), n * STEP_MS))
    return () => timers.forEach(clearTimeout)
  }, [run])

  const found = SAMPLE.filter((m) => m.kind)
  const lit = (m: (typeof SAMPLE)[number]) => m.kind && found.indexOf(m) < step

  return (
    <div ref={ref} className="mt-12 grid gap-6 rounded-md border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Group messages</p>
        <ul className="mt-4 space-y-3">
          {SAMPLE.map((m) => (
            <li
              key={m.text}
              className={`rounded-md border bg-white px-4 py-3 text-[15px] ${lit(m) ? 'border-brand-600' : 'border-slate-200'}`}
            >
              {m.text}
            </li>
          ))}
        </ul>
        <button type="button" className={`${btn} mt-5`} onClick={() => setRun((r) => r + 1)} disabled={run > 0 && step < 3}>
          Play again
        </button>
      </div>
      <div className="flex flex-col rounded-md bg-black p-6 text-white" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">Propsell reads</p>
        {step === 0 && <p className="m-auto py-10 text-center text-slate-400">Reading the messages…</p>}
        {found.slice(0, step).map((m) => (
          <div key={m.text} className="mt-4 animate-fade-in">
            <p className="text-sm text-slate-400">{m.kind} found</p>
            <div data-stagger className="mt-2 flex flex-wrap gap-2">
              {m.chips.map((c) => (
                <span key={c} className="rounded-md bg-white/10 px-3 py-1 text-sm">{c}</span>
              ))}
            </div>
          </div>
        ))}
        {step >= 3 && (
          <div className="animate-fade-in">
            <p className="mt-4 text-sm text-slate-400">Greetings and questions with no details are left out.</p>
            <div className="mt-5 rounded-md bg-brand-600 p-4">
              <p className="font-semibold">Match found</p>
              <p className="mt-1 text-sm">The buyer needs a 2 BHK in Wakad under ₹85L. The listing is a ready 2 BHK in Wakad at ₹82L.</p>
            </div>
          </div>
        )}
      </div>
      <p className="text-sm text-slate-500 lg:col-span-2">Sample messages, for illustration.</p>
    </div>
  )
}

export default function Product() {
  return (
    <>
      <PageHero
        title={<>Propsell turns <Hl>WhatsApp groups</Hl> into matched deals.</>}
        lead="Propsell is software for property brokers. It reads the property groups a broker chooses, picks out every buyer requirement and every listing, and shows which ones match. The broker continues to use WhatsApp exactly as before."
      >
        <Demo />
      </PageHero>

      <Section tone="gray">
        <H2>From a messy group to a clean match.</H2>
        <div data-stagger className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="1 · Connect WhatsApp">
            Scan a QR code in the web application to link your WhatsApp account, then pick the
            property groups. Propsell only reads; it never posts in your groups.
          </Card>
          <Card title="2 · Extract with Rahaa">
            Group messages become structured leads and listings, with requirement, budget,
            locality, configuration and price. The original message stays beside every record.
          </Card>
          <Card title="3 · Match and share">
            See which leads fit your listings and which listings fit your buyers, then share a
            prepared message on WhatsApp.
          </Card>
        </div>
      </Section>

      <Section className="grid gap-10 lg:grid-cols-2">
        <div>
          <H2>Ask about your deals in your own words.</H2>
          <Lead>
            Rahaa is the assistant inside Propsell. Ask in English, Hindi or Marathi, and it answers
            from your own leads and listings, with the records it used shown beside the answer.
          </Lead>
          <a href={`${APP_URL}/signup`} className={`${btn} mt-8`}>
            Create account
          </a>
        </div>
        <div data-stagger className="space-y-3 self-center">
          {['Which 2 BHK leads came in today?', 'Wakad mein 1 crore ke andar kaunse flats hain?', 'Show buyers for my Baner listing'].map((q) => (
            <p key={q} className="ml-auto w-fit max-w-[90%] rounded-md bg-brand-600 px-4 py-2.5 text-white">
              {q}
            </p>
          ))}
        </div>
      </Section>

      <CtaBand signupUrl={`${APP_URL}/signup`} />
    </>
  )
}
