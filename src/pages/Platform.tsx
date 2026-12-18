import Icon from '../components/Icon'
import { AppBar, Device, FeedRow, Push, TabBar, useInView, useLoop } from '../components/Phone'

const ALERTS = [
  ['New match · Wakad', '2 BHK · 82L · Ready'],
  ['New match · Baner', '3 BHK · 1.4Cr'],
  ['Reply sent', 'to Buyer #214'],
]

// Steps 1-3: each alert drops in as a push banner, then joins the feed; 4: all in the feed.
function AlertsPhone() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useLoop(4, inView, 1800, 3000)
  const inFeed = ALERTS.slice(0, step >= 4 ? 3 : Math.max(step - 1, 0)).reverse()
  const banner = step >= 1 && step <= 3 ? ALERTS[step - 1] : null
  return (
    <div ref={ref}>
      <Device>
        {banner && <Push key={banner[0]} title={banner[0]} body={banner[1]} />}
        <AppBar />
        <div className="feedlist">
          {inFeed.map(([title, line]) => (
            <FeedRow key={title} title={title} line={line} badge={title.startsWith('New match') ? 'MATCH' : 'SENT'} />
          ))}
          {inFeed.length === 0 && <div className="skel" />}
        </div>
        <TabBar />
      </Device>
    </div>
  )
}

// The web app's Workspace: header, Records Feed on the left, Rahaa chat in the middle.
const RECORDS: { title: string; group: string; text: string; lead: boolean; priority: string; meta: string }[] = [
  { title: 'Buyer · Wakad', group: 'Wakad Buyers', text: 'Need 2 BHK Wakad, ready possession, under 85L', lead: true, priority: 'high', meta: '2 BHK · ₹85L' },
  { title: 'Ready 2 BHK · Wakad', group: 'Baner Listings', text: 'Ready 2 BHK Wakad, 82L, available now', lead: false, priority: 'medium', meta: '2 BHK · ₹82L' },
  { title: '3 BHK · Baner', group: 'Baner Listings', text: '3 BHK Baner 1.4Cr, Dec possession', lead: false, priority: 'low', meta: '3 BHK · ₹1.4Cr' },
]
const ASK = 'Any buyer for the Wakad 2 BHK at 82L?'
const REPLY = 'Yes. One buyer needs a 2 BHK in Wakad under ₹85L, ready possession.'

// Steps: 0 greeting, 1 question typed, 2 thinking, 3 answer with the matched record.
function WebApp() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useLoop(3, inView, 1600, 4000)
  return (
    <div ref={ref} className="browser" aria-hidden="true">
      <div className="browser-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url">app.propsell.si/chat</span>
      </div>
      <div className="wa-app">
        <div className="wa-app-head">
          <img src="/logo-full.png" alt="" />
          <div className="wa-app-tabs">
            {['All Records', 'Leads', 'Properties', 'Closed'].map((t, i) => (
              <span key={t} className={i === 0 ? 'on' : undefined}>
                {t}
              </span>
            ))}
          </div>
          <span className="conn">
            <i /> Connected
          </span>
          <span className="me" />
        </div>
        <div className="wa-app-body">
          <aside>
            <div className="feed-h">
              <b>Records Feed</b>
              <span>{RECORDS.length}</span>
            </div>
            <div className="search">
              <Icon name="search" size={11} /> Search leads or properties…
            </div>
            {RECORDS.map((r, i) => (
              <div key={r.title} className={step === 3 && i === 0 ? 'rec on' : 'rec'}>
                <div className="rec-top">
                  <span className={r.lead ? 'av' : 'av p'}>{r.title.slice(0, 1)}</span>
                  <div>
                    <b>{r.title}</b>
                    <small>{r.group}</small>
                  </div>
                </div>
                <p>{r.text}</p>
                <div className="rec-foot">
                  <span className={r.lead ? 'k ld' : 'k'}>{r.lead ? 'LEAD' : 'PROPERTY'}</span>
                  <span className={`pr ${r.priority}`}>{r.priority}</span>
                  <em>{r.meta}</em>
                </div>
              </div>
            ))}
          </aside>
          <div className="chat">
            <div className="msgs-area">
              {step === 0 ? (
                <div className="hello">
                  <img src="/logo-mark.png" alt="" />
                  <b>Good morning</b>
                  <span>Ask about your leads and listings.</span>
                </div>
              ) : (
                <>
                  <div className="me-msg">{ASK}</div>
                  {step === 2 && (
                    <div className="bot-msg thinking">
                      <i />
                      <i />
                      <i />
                    </div>
                  )}
                  {step === 3 && (
                    <div className="bot-msg">
                      {REPLY}
                      <span className="src">A · Buyer · Wakad</span>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="ask">
              <span>{step === 0 ? 'Ask Rahaa about your leads and listings…' : ' '}</span>
              <b>
                <Icon name="send" size={12} />
              </b>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Platform() {
  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Platform</div>
          <h1>
            One Propsell. <span className="h">Web and mobile.</span>
          </h1>
          <p className="lead">
            Propsell begins on the web. The account is created, WhatsApp is connected, and then the mobile app is
            installed. The WhatsApp connection is made only on the web application, so it is always the first step.
          </p>
        </div>
      </section>

      <section className="g">
        <div className="w two wide">
          <div className="rv">
            <WebApp />
          </div>
          <div className="rv d1">
            <div className="tag">Web application</div>
            <h2>The full experience</h2>
            <p>WhatsApp is connected and managed here, and so are analytics, account details, credits and billing.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="w two">
          <div className="rv">
            <div className="tag">Mobile application</div>
            <h2>Made for brokers on the move</h2>
            <p>Match alerts arrive the moment they happen, and quick replies can be sent between site visits.</p>
          </div>
          <div className="rv d1">
            <AlertsPhone />
          </div>
        </div>
      </section>

      <section>
        <div className="w rv band c">
          <div className="tag">Download</div>
          <h2>Available on Android and iOS.</h2>
          <p style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn" href="#">
              <Icon name="googleplay" size={16} />
              Google Play
            </a>
            <a className="btn" href="#">
              <Icon name="apple" size={17} />
              App Store
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
