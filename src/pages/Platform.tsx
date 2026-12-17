import { Link } from 'react-router-dom'

const ALERTS = [
  ['New match · Wakad', '2 BHK · 82L · Ready'],
  ['New match · Baner', '3 BHK · 1.4Cr'],
  ['Reply sent', 'to Buyer #214'],
]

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
        <div className="w two">
          <div className="rv">
            <div className="laptop" aria-hidden="true">
              <i className="b" />
              <i />
              <i style={{ width: '70%' }} />
              <div className="grid" style={{ marginTop: 14 }}>
                <div className="card" style={{ padding: 14 }}>
                  <b className="h">₹2,000</b>
                  <br />
                  this month
                </div>
                <div className="card" style={{ padding: 14 }}>
                  <b className="h">38</b>
                  <br />
                  matches
                </div>
              </div>
            </div>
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
            <div className="phone" style={{ width: 240, height: 440 }}>
              <div className="bar">Propsell</div>
              <div style={{ padding: 12 }}>
                {ALERTS.map(([title, line]) => (
                  <div key={title} className="card" style={{ padding: 14, marginBottom: 10 }}>
                    <b className="h">{title}</b>
                    <p style={{ fontSize: 13 }}>{line}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dk c">
        <div className="w rv">
          <div className="tag">Download</div>
          <h2>Available on Android and iOS.</h2>
          <p style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn wh" to="/signin">
              Google Play
            </Link>
            <Link className="btn wh" to="/signin">
              App Store
            </Link>
          </p>
          <div className="qr" style={{ margin: '20px auto 10px' }} aria-hidden="true" />
          <p style={{ fontSize: 14 }}>Scan to download</p>
        </div>
      </section>
    </>
  )
}
