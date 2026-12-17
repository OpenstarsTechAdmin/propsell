import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

const FEED = [
  'Need 2 BHK Wakad, ready possession, under 85L',
  'Anyone with flats in Baner?',
  'Good morning all',
  'Ready 2 BHK Wakad, 82L, available now',
]

function Feed() {
  const once = (k: number) => (
    <>
      {FEED.map((m) => (
        <span key={`${k}-${m}`}>{m}</span>
      ))}
      <span className="more">…and 200 more messages</span>
    </>
  )
  // Two copies so the scroll animation loops without a jump.
  return (
    <div className="feed">
      {once(0)}
      {once(1)}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero home">
        <div className="w two">
          <div>
            <div className="tag">Property brokers in India</div>
            <h1>
              Property brokers do not lose deals because they are slow. They lose them because their entire business
              sits inside <span className="h">WhatsApp groups.</span>
            </h1>
          </div>
          <div className="pw">
            <div className="fl k" style={{ top: 120, left: -10 }}>
              214 unread
            </div>
            <div className="fl" style={{ bottom: 90, right: -6, animationDelay: '1.5s' }}>
              A match, missed ✕
            </div>
            <div className="phone">
              <div className="bar">Wakad Buyers · Baner Listings · +48 more</div>
              <Feed />
            </div>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="w two">
          <div className="rv">
            <div className="tag">Who this is about</div>
            <h2>A broker with no office system.</h2>
            <p>
              A property broker in India works without an office system. Buyer requirements arrive in one group,
              listings in another, and builder inventory in a third. Most brokers belong to{' '}
              <b>twenty, thirty, sometimes fifty groups</b>, and every one of them is active from morning till night.
            </p>
          </div>
          <div className="rv d1 pill" style={{ margin: 0 }}>
            <span>Wakad Buyers</span>
            <span>Baner Listings</span>
            <span>Hinjewadi Resale</span>
            <span>Builder Updates</span>
            <span>Pune East Brokers</span>
            <span>Kharadi Launches</span>
            <span>Channel Partners</span>
            <span>+ 43 more</span>
          </div>
        </div>
      </section>

      <section>
        <div className="w c rv">
          <div className="tag">The problem</div>
          <div className="big">
            A requirement is posted at eleven. By noon, <span className="h">two hundred newer messages</span> sit on top
            of it.
          </div>
          <div className="tl">
            <div>
              <b>11:00</b>Buyer posts: 2 BHK, Wakad, under 85L
            </div>
            <div>
              <b>11:40</b>In another group, a matching flat is posted
            </div>
            <div className="x">
              <b>12:00</b>200+ messages bury both. They never meet.
            </div>
          </div>
          <p style={{ marginTop: 34 }} className="lead">
            Somewhere in another group, a flat that matches that buyer was posted an hour earlier. The two messages
            never meet. The broker who needed the flat never sees it, and the broker who has the flat never hears about
            the buyer.
          </p>
        </div>
      </section>

      <section className="g">
        <div className="w two">
          <div className="rv">
            <div className="tag">How often it happens</div>
            <h2>Every day, in every group, to every broker.</h2>
            <p>
              Each morning begins with scrolling back through the night’s messages, and each evening ends the same way.
              The scrolling never stops, because the next message is always one more chance to miss something.
            </p>
          </div>
          <div className="rv d1 grid" style={{ margin: 0 }}>
            <div className="card">
              <h3>Morning</h3>
              <p>Scroll back through the night. Hunt for one requirement.</p>
            </div>
            <div className="card">
              <h3>Evening</h3>
              <p>Scroll again. Hope nothing important was missed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dk">
        <div className="w c">
          <div className="tag">What it costs</div>
          <h2 className="rv">Hours lost, and deals lost with them.</h2>
          <div className="grid c rv d1">
            <div className="num">
              <span className="cu" data-n="10" data-p="[" data-s=" hrs]">
                [10 hrs]
              </span>
              <small>spent scrolling and searching, every week</small>
            </div>
            <div className="num">
              <span className="cu" data-n="1" data-p="[" data-s=" deal]">
                [1 deal]
              </span>
              <small>lost every month to a reply that came too late</small>
            </div>
            <div className="num">
              <span className="cu" data-n="60000" data-p="[₹" data-s="]">
                [₹60,000]
              </span>
              <small>average commission gone with each lost deal</small>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="rv">
            <div className="tag">What brokers do about it</div>
            <h2>Stars, notebooks and spreadsheets.</h2>
            <p className="lead">
              Brokers star messages and forget them. They copy requirements into notebooks and phone notes. They ask the
              group the same question again, until the group stops answering. Some build spreadsheets, but updating a
              spreadsheet takes more time than the deals it is meant to protect.
            </p>
          </div>
          <div className="grid">
            <div className="card rv">
              <div className="ic">
                <Icon name="star" />
              </div>
              <h3>Star and forget</h3>
              <p>Starred messages pile up and are never opened again.</p>
            </div>
            <div className="card rv d1">
              <div className="ic">
                <Icon name="notebook" />
              </div>
              <h3>Copy into notebooks</h3>
              <p>Requirements are re-typed into notes and go stale in a day.</p>
            </div>
            <div className="card rv d2">
              <div className="ic">
                <Icon name="sheet" />
              </div>
              <h3>Build spreadsheets</h3>
              <p>Updating the sheet takes more time than the deals it protects.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="w c rv">
          <div className="tag">The real cause</div>
          <div className="big">
            The groups are not the problem. They are where the deals are. The problem is that{' '}
            <span className="h">no one can read thousands of messages a day</span> and still catch the one that matters.
          </div>
          <Link className="btn" to="/product">
            See how Propsell works →
          </Link>
        </div>
      </section>
    </>
  )
}
