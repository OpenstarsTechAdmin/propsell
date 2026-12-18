import { useState } from 'react'
import { LOGIN_URL } from '../lib/app'

const FAQS: [string, string][] = [
  ['How to connect WhatsApp?', 'From the web application, under Connect. Scan the QR code, then choose the groups.'],
  ['Can Propsell read personal chats?', 'No. Propsell reads only the groups that are chosen.'],
  [
    'How do tokens work?',
    'One token is one rupee. Each action uses a few tokens, and the balance is always visible in the web application.',
  ],
  ['What happens when tokens finish?', 'Propsell pauses until more are added. Nothing is deleted.'],
  [
    'How are referral tokens earned?',
    'By sharing the referral link. When a broker signs up through it, both receive tokens.',
  ],
  [
    'What is the difference between Manual, Semi-auto and Autonomous?',
    'It is how much of the work AI does. Manual finds matches, Semi-auto drafts replies, and Autonomous handles the customer.',
  ],
  ['How to disconnect Propsell?', 'From the web application, under Connect, in one click.'],
  ['How to delete data or an account?', 'From Account settings, or by raising a request here.'],
]

export default function Support() {
  const [q, setQ] = useState('')
  const term = q.toLowerCase().replace('?', '').trim()

  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Support</div>
          <h1>
            Hi, how can we <span className="h">help?</span>
          </h1>
          <p className="lead">Explore popular topics, or ask the digital assistant for guided support.</p>
          <input
            className="t"
            type="search"
            aria-label="Search for help"
            placeholder="Search for help. Add a ? at the end for step-by-step guidance."
            style={{ maxWidth: 620 }}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </section>

      <section className="g">
        <div className="w rv">
          <div className="tag">Popular FAQs</div>
          <div>
            {FAQS.map(([question, answer]) => (
              <details key={question} hidden={!!term && !`${question} ${answer}`.toLowerCase().includes(term)}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="w rv">
          <div className="tag">Get in touch</div>
          <h2>Still need help?</h2>
          <p>A query can be written below, and the Propsell team replies within 1 working day.</p>
          <textarea rows={4} aria-label="Your query" placeholder="Tell us what happened." />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', margin: '18px 0 14px' }}>
            <a className="btn" href={LOGIN_URL}>
              Contact support
            </a>
            <span style={{ fontSize: 14, color: 'var(--muted)' }}>Login required</span>
          </div>
          <p style={{ fontSize: 15 }}>
            For urgent issues, Contact support leads to the portal, where the digital assistant, Rahaa, handles the first
            query.
          </p>
        </div>
      </section>
    </>
  )
}
