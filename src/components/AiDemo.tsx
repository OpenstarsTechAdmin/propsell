import { useEffect, useRef, useState, type RefObject } from 'react'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True while the element is on screen, so the loops only run when someone can see them. */
function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return on
}

const show = (on: boolean) => (on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2')

function RahaaAvatar() {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">
      <img src="/logo-mark.png" alt="" className="h-5 w-5" />
    </span>
  )
}

function Dots() {
  return (
    <span className="ai-dots inline-flex gap-1 align-middle" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

const MESSAGES = [
  ['Buyers group', 'Need 2 BHK Wakad, ready possession, under 85L'],
  ['Baner brokers', 'Anyone with flats in Baner?'],
  ['Pune resale', 'Good morning all'],
  ['Listings group', 'Ready 2 BHK Wakad, 82L, available now'],
]

// Step n shows: 1-4 messages, 5 reading, 6 lead, 7 listing, 8 match. Then it loops.
const STEP_DELAYS = [500, 650, 650, 650, 650, 1500, 900, 900, 3200]
const LAST = STEP_DELAYS.length - 1
const STATUS = ['Waiting for messages', 'New messages', 'New messages', 'New messages', 'New messages', 'Reading the messages', 'Found a lead', 'Found a listing', 'Match found']

/** Home hero: group messages arrive, Rahaa reads them and pulls out a lead, a listing and the match. */
export function LiveExtraction() {
  const ref = useRef<HTMLDivElement>(null)
  const on = useOnScreen(ref)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduceMotion()) {
      setStep(LAST)
      return
    }
    if (!on) return
    const t = setTimeout(() => setStep((s) => (s >= LAST ? 0 : s + 1)), STEP_DELAYS[step])
    return () => clearTimeout(t)
  }, [on, step])

  const working = step > 0 && step < LAST
  const lit = (i: number) => (i === 0 && step >= 6) || (i === 3 && step >= 7)

  return (
    <div ref={ref} className="ai-glow relative isolate">
      {/* Everything stays mounted and only fades, so the panel keeps one height and the page never jumps. */}
      <div className="relative overflow-hidden rounded-xl bg-black p-5 text-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <RahaaAvatar />
          <div className="min-w-0">
            <p className="text-sm font-semibold">Rahaa</p>
            <p className="text-xs text-slate-400" aria-live="polite">
              {STATUS[step]} {working && <Dots />}
            </p>
          </div>
        </div>

        <ul className="relative mt-4 space-y-2.5">
          {step === 5 && <span className="ai-scan" aria-hidden="true" />}
          {MESSAGES.map(([group, text], i) => (
            <li
              key={text}
              className={`rounded-lg border px-3.5 py-2.5 transition-[opacity,translate,background-color,border-color] duration-500 ${show(i < step)} ${lit(i) ? 'border-brand-400 bg-brand-600/20' : 'border-white/10 bg-white/5'} ${step >= 6 && (i === 1 || i === 2) ? 'opacity-40!' : ''}`}
            >
              <span className="block text-[11px] font-semibold text-brand-300">{group}</span>
              <span className="text-sm">{text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-2.5">
          <Extracted kind="Lead" on={step >= 6} chips={['2 BHK', 'Wakad', 'Under ₹85L', 'Ready']} />
          <Extracted kind="Listing" on={step >= 7} chips={['2 BHK', 'Wakad', '₹82L', 'Available now']} />
          <div className={`rounded-lg bg-brand-600 px-4 py-3 transition-[opacity,translate] duration-500 ${show(step >= 8)}`}>
            <p className="text-sm font-semibold">Match found</p>
            <p className="text-xs text-brand-100">Buyer in Wakad, under ₹85L ↔ ready 2 BHK in Wakad at ₹82L</p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">Sample messages, for illustration.</p>
    </div>
  )
}

function Extracted({ kind, chips, on }: { kind: string; chips: string[]; on: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2.5 transition-[opacity,translate] duration-500 ${show(on)}`}>
      <span className="mr-1 text-xs font-semibold text-brand-300">{kind}</span>
      {chips.map((c, i) => (
        // A new key on each reveal restarts the chip pop-in.
        <span key={`${c}-${on}`} className={`rounded-md bg-white/10 px-2 py-0.5 text-xs ${on ? 'ai-chip' : ''}`} style={{ animationDelay: `${i * 90}ms` }}>
          {c}
        </span>
      ))}
    </div>
  )
}

const CHATS = [
  {
    q: 'Which 2 BHK leads came in today?',
    a: 'Two buyers asked for a 2 BHK in Wakad today. Both want ready possession, and the higher budget is under 85 lakh.',
    sources: ['A · Lead · Wakad 2 BHK', 'B · Lead · Wakad 2 BHK'],
  },
  {
    q: 'Baner mein 3 BHK listing hai kya?',
    a: 'Haan, Baner mein ek 3 BHK listing hai, 1.4 crore ki, December possession ke saath.',
    sources: ['A · Listing · Baner 3 BHK'],
  },
  {
    q: 'Show buyers for my Wakad listing',
    a: 'One buyer fits your ready 2 BHK in Wakad: ready possession, budget under 85 lakh.',
    sources: ['A · Lead · Wakad 2 BHK'],
  },
]

type Phase = 'ask' | 'think' | 'stream' | 'done'

/** Product page: a sample Rahaa conversation that types its answer and cites the records it used. */
export function RahaaChat() {
  const ref = useRef<HTMLDivElement>(null)
  const on = useOnScreen(ref)
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('ask')
  const [chars, setChars] = useState(0)
  const chat = CHATS[idx]

  useEffect(() => {
    if (reduceMotion()) {
      setPhase('done')
      setChars(chat.a.length)
      return
    }
    if (!on) return
    if (phase === 'stream') {
      const t = setInterval(() => setChars((c) => c + 2), 28)
      return () => clearInterval(t)
    }
    const next: Record<Exclude<Phase, 'stream'>, [number, () => void]> = {
      ask: [700, () => setPhase('think')],
      think: [1100, () => setPhase('stream')],
      done: [3200, () => {
        setIdx((i) => (i + 1) % CHATS.length)
        setChars(0)
        setPhase('ask')
      }],
    }
    const [ms, fn] = next[phase]
    const t = setTimeout(fn, ms)
    return () => clearTimeout(t)
  }, [on, phase, chat.a.length])

  useEffect(() => {
    if (phase === 'stream' && chars >= chat.a.length) setPhase('done')
  }, [phase, chars, chat.a.length])

  return (
    <div ref={ref} className="ai-glow relative isolate">
      {/* All three exchanges share one grid cell, so the box is as tall as the longest and never resizes. */}
      <div className="relative grid rounded-xl bg-black p-5 text-white shadow-2xl">
        {CHATS.map((c, i) => {
          const active = i === idx
          const answered = active && phase === 'done'
          return (
            <div key={c.q} className={`col-start-1 row-start-1 flex flex-col gap-4 ${active ? '' : 'invisible'}`}>
              <p className="ml-auto max-w-[85%] rounded-lg bg-brand-600 px-4 py-2.5 text-sm">{c.q}</p>
              <div className={`flex gap-3 transition-opacity duration-300 ${active && phase !== 'ask' ? 'opacity-100' : 'opacity-0'}`}>
                <RahaaAvatar />
                <div className="min-w-0 flex-1">
                  <div className="relative text-sm leading-6">
                    <p className="invisible">{c.a}</p>
                    <p className="absolute inset-0">
                      {active && phase === 'think' ? (
                        <span className="text-slate-400">
                          Searching your leads and listings <Dots />
                        </span>
                      ) : (
                        <>
                          {active ? c.a.slice(0, chars) : ''}
                          {active && phase === 'stream' && <span className="ai-caret" aria-hidden="true" />}
                        </>
                      )}
                    </p>
                  </div>
                  <div className={`mt-3 flex flex-wrap gap-2 ${answered ? '' : 'invisible'}`}>
                    {c.sources.map((src, j) => (
                      <span
                        key={`${src}-${answered}`}
                        className={`rounded-md border border-white/15 px-2.5 py-1 text-xs text-slate-300 ${answered ? 'ai-chip' : ''}`}
                        style={{ animationDelay: `${j * 120}ms` }}
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500">Sample conversation, for illustration.</p>
    </div>
  )
}
