import { Fragment, useEffect, useRef, useState } from 'react'
import CtaBand from '../components/CtaBand'
import Icon from '../components/Icon'
import { useInView } from '../components/Phone'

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

// The product demo video: loads when it nears the screen, plays muted while visible.
function Demo() {
  const video = useRef<HTMLVideoElement>(null)
  const [ref, inView] = useInView<HTMLDivElement>()
  const [load, setLoad] = useState(false)
  const [muted, setMuted] = useState(true)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Sources added after mount need load() before the video picks one.
  useEffect(() => {
    if (load) video.current?.load()
  }, [load])

  useEffect(() => {
    const v = video.current
    if (inView) setLoad(true)
    if (!v || reduce) return
    if (inView) v.play().catch(() => {})
    else v.pause()
  }, [inView, load, reduce])

  const replay = () => {
    const v = video.current
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => {})
  }
  const toggleSound = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <div className="demo-video" ref={ref}>
      <video
        ref={video}
        poster="/product-demo-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        controls={reduce}
        aria-label="Propsell product demo"
      >
        {load && <source src="/product-demo.mp4" type="video/mp4" />}
      </video>
      <div className="demo-bar">
        <img src="/logo-mark.png" alt="Propsell" />
        <button
          type="button"
          className="replay"
          onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          title={muted ? 'Sound on' : 'Sound off'}
        >
          <Icon name={muted ? 'muted' : 'sound'} size={16} />
        </button>
        <button type="button" className="replay" onClick={replay} aria-label="Replay the demo" title="Replay">
          <Icon name="replay" size={16} />
        </button>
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
              Save <span className="h">70%</span> of the time. Recover <span className="h">₹35,000+</span> a month.
            </h2>
          </div>
          <div className="grid rv">
            <div className="card">
              <h3>WhatsApp alone</h3>
              <ul className="vlist">
                <li>
                  <Icon name="minus" size={16} />
                  <span>
                    <b>₹72,000</b>
                    lost every month
                  </span>
                </li>
                <li>
                  <Icon name="minus" size={16} />
                  <span>
                    <b>30%</b>
                    of requirements unanswered
                  </span>
                </li>
                <li>
                  <Icon name="minus" size={16} />
                  <span>
                    <b>40 hours</b>
                    a month spent scrolling
                  </span>
                </li>
              </ul>
            </div>
            <div className="card tint">
              <h3>With Propsell</h3>
              <ul className="vlist">
                <li>
                  <Icon name="check" size={16} />
                  <span>
                    <b>₹1,500–2,000</b>
                    a month
                  </span>
                </li>
                <li>
                  <Icon name="check" size={16} />
                  <span>
                    <b>40% more</b>
                    matches found
                  </span>
                </li>
                <li>
                  <Icon name="check" size={16} />
                  <span>
                    <b>28 hours</b>
                    a month saved
                  </span>
                </li>
                <li>
                  <Icon name="check" size={16} />
                  <span>
                    <b>5x faster</b>
                    replies
                  </span>
                </li>
              </ul>
              <p className="note">A single extra deal covers many months of use.</p>
            </div>
          </div>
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
                  <Icon name="play" size={26} />
                </i>
                Founder walkthrough · about 2 m
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="w grid" style={{ marginTop: 0 }}>
          <div className="card tint rv">
            <div className="tag">Whitepaper</div>
            <h3>The full story.</h3>
            <p style={{ marginBottom: 20 }}>
              How Propsell reads messy property chats, how matching works, and why brokers are moving to AI.
            </p>
            <a className="btn s" href="#whitepaper" style={{ marginTop: 20 }}>
              Read the whitepaper
            </a>
          </div>
          <div className="card rv d1">
            <div className="tag">Customer stories</div>
            <p className="quote">
              “A requirement had been sitting in a group for two days. Propsell showed me the match within the hour, and
              the deal closed that week.”
            </p>
            <div className="by">Broker, Pune</div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
