import { useState } from 'react'
import { monthlyTokens } from '../lib/pricing'
import Icon from '../components/Icon'
import { LOGIN_URL } from '../lib/app'

const MODES = ['Manual', 'Semi-auto', 'Autonomous']

const inr = (n: number) => n.toLocaleString('en-IN')

function Calculator() {
  const [groups, setGroups] = useState(20)
  const [perDay, setPerDay] = useState(25)
  const [mode, setMode] = useState(0)
  const [chats, setChats] = useState(20)
  const tokens = monthlyTokens(groups, perDay, mode, chats)

  return (
    <div className="calc rv">
      <div>
        <label htmlFor="c-groups">
          Groups: <b>{groups}</b>
        </label>
        <input id="c-groups" type="range" min={5} max={60} value={groups} onChange={(e) => setGroups(+e.target.value)} />
        <label htmlFor="c-msgs">
          Messages per group, per day: <b>{perDay}</b>
        </label>
        <input id="c-msgs" type="range" min={5} max={60} value={perDay} onChange={(e) => setPerDay(+e.target.value)} />
        <label id="c-mode">Mode</label>
        <div className="seg" role="group" aria-labelledby="c-mode">
          {MODES.map((m, i) => (
            <button key={m} type="button" className={mode === i ? 'on' : undefined} aria-pressed={mode === i} onClick={() => setMode(i)}>
              {m}
            </button>
          ))}
        </div>
        {mode === 2 && (
          <>
            <label htmlFor="c-chats">
              Customer chats per month: <b>{chats}</b>
            </label>
            <input id="c-chats" type="range" min={5} max={100} value={chats} onChange={(e) => setChats(+e.target.value)} />
          </>
        )}
      </div>
      <div className="tot" aria-live="polite">
        <div className="tile">
          <b>{inr(tokens)}</b>
          <small>tokens a month</small>
        </div>
        <div className="tile">
          <b>₹{inr(tokens)}</b>
          <small>estimated cost</small>
        </div>
        <div className="tile">
          <b>{(60000 / Math.max(tokens, 1)).toFixed(0)}</b>
          <small>months covered by one extra deal</small>
        </div>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Pricing</div>
          <h1>
            Getting started is <span className="h">free.</span>
          </h1>
          <p className="lead">Free tokens are available on sign-up, enough to connect groups and see the first matches.</p>
          <a className="btn" href={LOGIN_URL}>
            Claim free tokens →
          </a>
        </div>
      </section>

      <section className="g">
        <div className="w">
          <div className="rv">
            <div className="tag">Calculator</div>
            <h2>See what Propsell would cost.</h2>
          </div>
          <Calculator />
        </div>
      </section>

      <section>
        <div className="w two">
          <div className="rv">
            <div className="tag">Usage-based</div>
            <h2>Pay only for what is used.</h2>
            <p>
              No fixed plans and no monthly minimum. Propsell runs on tokens, and <b>one token is one rupee.</b> Using
              less costs less. A new account receives 500 free tokens.
            </p>
            <p>
              For reference, most brokers spend roughly <b className="h">₹1,500 to 2,000 a month</b>, less than the
              value of a single missed lead.
            </p>
          </div>
          <div className="rv d1 card">
            <table>
              <thead>
                <tr>
                  <th>What Propsell does</th>
                  <th>Tokens</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Reads 100 messages</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td>Finds one match</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>Drafts one reply</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td>Runs one customer chat (Autonomous)</td>
                  <td>10</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="w">
          <div className="rv">
            <div className="tag">Three modes</div>
            <h2>The broker decides how much AI.</h2>
          </div>
          <div className="grid">
            <div className="card rv">
              <div className="ic">
                <Icon name="user" />
              </div>
              <h3>Manual</h3>
              <p>AI finds the matches and the broker replies.</p>
            </div>
            <div className="card rv d1">
              <div className="ic">
                <Icon name="pen" />
              </div>
              <h3>Semi-auto</h3>
              <p>AI drafts the reply and the broker approves it.</p>
            </div>
            <div className="card rv d2">
              <div className="ic">
                <Icon name="chat" />
              </div>
              <h3>Autonomous</h3>
              <p>AI speaks to the customer and closes the deal.</p>
            </div>
          </div>
          <p className="rv" style={{ marginTop: 28 }}>
            Whichever mode is chosen, charges are only on usage.
          </p>
        </div>
      </section>

      <section>
        <div className="w rv band c">
          <div className="tag">Referrals</div>
          <h2>
            Refer a broker. <span className="h">Earn tokens.</span>
          </h2>
          <p className="lead">
            A broker who refers another broker earns referral tokens, and the broker who joins earns them too. There is
            no limit on referrals.
          </p>
          <a className="btn" href={LOGIN_URL}>
            Get referral link
          </a>
        </div>
      </section>
    </>
  )
}
