import { Fragment, useEffect, useRef, useState } from 'react'
import CtaBand from '../components/CtaBand'
import Icon from '../components/Icon'

const MESSAGES = [
  'Need 2 BHK Wakad, ready possession, under 85L',
  'Good morning all 🙏',
  'Ready 2 BHK Wakad, 82L, available now',
  '3 BHK Baner 1.4Cr, Dec possession',
]

const FOUND: { at: number; label: string; chips: string[] }[] = [
  { at: 0, label: 'Buyer found', chips: ['2 BHK', 'Wakad', 'Under ₹85L', 'Ready'] },
  { at: 2, label: 'Listing found', chips: ['2 BHK', 'Wakad', '₹82L', 'Available now'] },
]

// [text, kind]: 'em' is a Propsell message, 'me' is the broker, '' is the customer.
const CV: [string, 'em' | 'me' | ''][][] = [
  [
    ['Propsell found a match: Wakad 2 BHK, 82L', 'em'],
    ['Buyer #214 needs exactly this. Open the match.', 'em'],
    ['Replying myself', 'me'],
  ],
  [
    ['Match found. Draft reply ready.', 'em'],
    ['Hi, a ready 2 BHK in Wakad at 82L fits your budget. Free for a visit this weekend?', ''],
    ['Approve and send', 'me'],
  ],
  [
    ['Buyer #214 asked about parking and price.', 'em'],
    ['Propsell answered, and booked a site visit for Saturday, 11 am.', ''],
    ['Deal closed ✓ Broker notified', 'me'],
  ],
]

function Demo() {
  const [step, setStep] = useState(0) // 0 idle, 1 buyer, 2 listing, 3 match
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const run = () => {
    timers.current.forEach(clearTimeout)
    setStep(0)
    timers.current = [300, 1200, 2400].map((ms, i) => window.setTimeout(() => setStep(i + 1), ms))
  }

  const shown = FOUND.slice(0, Math.min(step, 2))
  return (
    <div className="demo">
      <div className="msgs">
        <h4>Group messages</h4>
        {MESSAGES.map((m, i) => (
          <div key={m} className={shown.some((f) => f.at === i) ? 'on' : undefined}>
            {m}
          </div>
        ))}
        <button className="btn" type="button" onClick={run}>
          <Icon name="play" size={16} />
          Run Propsell
        </button>
      </div>
      <div className="out" aria-live="polite">
        <h4>Propsell reads</h4>
        {shown.map((f) => (
          <div key={f.label}>
            <div className="found">{f.label}</div>
            {f.chips.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        ))}
        {step === 3 && (
          <div className="match">
            <b>
              <Icon name="check" size={16} /> Match found
            </b>
            Buyer needs 2 BHK in Wakad under ₹85L. Listing: 2 BHK, Wakad, ₹82L.
            <br />
            <small>Alert sent to your phone · 3 seconds</small>
          </div>
        )}
      </div>
    </div>
  )
}

function Modes() {
  const [mode, setMode] = useState(0)
  return (
    <>
      <div className="tabs">
        {['Manual', 'Semi-auto', 'Autonomous'].map((t, i) => (
          <button key={t} type="button" className={mode === i ? 'on' : undefined} onClick={() => setMode(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="cv" key={mode}>
        {CV[mode].map(([text, kind]) => (
          <span key={text} className={kind === 'me' ? 'me' : undefined}>
            {kind === 'em' && (
              <>
                <em>Propsell</em>
                <br />
              </>
            )}
            {text.split(' ✓ ').map((part, i) => (
              <Fragment key={part}>
                {i > 0 && (
                  <>
                    {' '}
                    <Icon name="check" size={14} />{' '}
                  </>
                )}
                {part}
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </>
  )
}

export default function Product() {
  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Product</div>
          <h1>
            Propsell turns <span className="h">WhatsApp groups</span> into matched deals.
          </h1>
          <p className="lead">
            Propsell is AI software for property brokers. It reads the property groups a broker chooses, picks out every
            buyer requirement and every listing, and shows which ones match. The broker continues to use WhatsApp
            exactly as before.
          </p>
          <Demo />
        </div>
      </section>

      <section className="g">
        <div className="w">
          <div className="rv">
            <div className="tag">How it works</div>
            <h2>From a messy group to a clean match.</h2>
          </div>
          <div className="grid">
            <div className="card rv">
              <div className="ic">
                <Icon name="link" />
              </div>
              <h3>Connect WhatsApp</h3>
              <p>
                Scan a QR code from Settings to link your WhatsApp account. then pick the property groups. The
                connection is read-only.
              </p>
            </div>
            <div className="card rv d1">
              <div className="ic">
                <Icon name="scan" />
              </div>
              <h3>Extract with Rahaa AI</h3>
              <p>
                Group messages become structured leads and listings, with requirement, budget, locality, configuration
                and price. The original message stays beside every record.
              </p>
            </div>
            <div className="card rv d2">
              <div className="ic">
                <Icon name="zap" />
              </div>
              <h3>Match and share</h3>
              <p>
                See every lead ranked against your listings, with the reason for each score. Add a broker note, then
                send a prepared message.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="rv">
            <div className="tag">Three modes</div>
            <h2>The broker decides how much AI.</h2>
            <p>Whichever mode is chosen, charges are only on usage.</p>
          </div>
          <Modes />
        </div>
      </section>

      <section className="g">
        <div className="w">
          <div className="rv">
            <div className="tag">Value</div>
            <h2>
              Save [70%] of the time. Recover ₹[35,000]+ a month.
            </h2>
          </div>
          <div className="bars rv" style={{ marginTop: 34 }}>
            <div className="b1">WhatsApp alone · ₹[72,000] lost every month</div>
            <div className="b2">With Propsell · ₹[1,500–2,000] a month</div>
          </div>
          <div className="grid rv">
            <div className="card vs">
              <h3>WhatsApp alone</h3>
              <b>₹[72,000]</b>
              <p>lost every month</p>
              <p>[30%] of requirements unanswered</p>
              <p>[40 hours] a month spent scrolling</p>
            </div>
            <div className="card vs">
              <h3>With Propsell</h3>
              <b>₹[1,500–2,000]</b>
              <p>a month</p>
              <p>[40% more] matches found</p>
              <p>[28 hours] a month saved · replies [5x] faster</p>
            </div>
          </div>
          <p style={{ marginTop: 28 }}>A single extra deal covers many months of use.</p>
        </div>
      </section>

      <section>
        <div className="w two">
          <div className="rv">
            <div className="tag">Walkthrough</div>
            <h2>A working Pune broker shows it live.</h2>
            <p>
              A short video by the founder, himself a working Pune broker, showing Propsell on live groups, start to
              finish.
            </p>
          </div>
          <div className="rv d1">
            <div className="vid">
              <div>
                <i>
                  <Icon name="play" size={30} />
                </i>
                Founder walkthrough · about 2 m
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="w c rv">
          <div className="tag">Whitepaper</div>
          <h2>The full story.</h2>
          <p className="lead">
            How Propsell reads messy property chats, how matching works, and why brokers are moving to AI.
          </p>
          <a className="btn o" href="#whitepaper">
            Read the whitepaper
          </a>
        </div>
      </section>

      <section>
        <div className="w c rv">
          <div className="tag">Customer stories</div>
          <div className="big">
            “A requirement had been sitting in a group for two days. Propsell showed me the match within the hour, and
            the deal closed that week.”
          </div>
          <p style={{ fontWeight: 600, color: 'var(--b)' }}>[Broker name, Pune]</p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
