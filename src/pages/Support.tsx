import { useState } from 'react'

import { Eyebrow, H2, Hl, PageHero, Section, btn } from '../components/ui'
import { CONTACT_EMAIL } from '../lib/app'

const FAQS = [
  ['How do I connect WhatsApp?', 'From the web application. Open Connect WhatsApp, scan the QR code from Linked Devices on your phone, then choose the groups.'],
  ['Does Propsell post in my groups?', 'No. Propsell only reads. Replies and shares are sent by you, from your own WhatsApp.'],
  ['Which languages does Rahaa understand?', 'English, Hindi and Marathi. Rahaa replies in the language you write in.'],
  ['Does Propsell cost anything?', 'Propsell is free while we are in early access. Rates will be published on the Pricing page before any charge.'],
  ['How do I disconnect WhatsApp?', 'From Settings in the web application, in one click. You can also remove Propsell from Linked Devices on your phone.'],
  ['How do I delete my data or my account?', 'From Settings in the web application, with Delete account, or by writing to us below.'],
  ['Do you sell my data?', 'No. We do not sell personal data or use it for advertising. See the Privacy Policy for details.'],
  ['Is Propsell a broker?', 'No. Propsell is software. Brokers using it are responsible for their own RERA registration and legal compliance.'],
]

export default function Support() {
  const [q, setQ] = useState('')
  const [text, setText] = useState('')
  const term = q.trim().toLowerCase()
  const shown = FAQS.filter(([a, b]) => `${a} ${b}`.toLowerCase().includes(term))
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Propsell support')}&body=${encodeURIComponent(text)}`

  return (
    <>
      <PageHero
        eyebrow="Support"
        title={<>Hi, how can we <Hl>help?</Hl></>}
        lead="Explore popular topics, or write to the Propsell team."
      >
        <label className="mt-8 block max-w-2xl">
          <span className="sr-only">Search for help</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for help"
            className="w-full rounded-md border border-slate-300 px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          />
        </label>
      </PageHero>

      <Section tone="gray">
        <Eyebrow>Popular questions</Eyebrow>
        <div className="mt-8 max-w-3xl divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
          {shown.map(([question, answer]) => (
            <details key={question} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                <span className="mr-2 inline-block text-brand-600 group-open:rotate-90">›</span>
                {question}
              </summary>
              <p className="mt-2 pl-5 text-[15px] leading-7 text-slate-700">{answer}</p>
            </details>
          ))}
          {shown.length === 0 && (
            <p className="px-5 py-4 text-slate-600">No matching topics. Write to us below.</p>
          )}
        </div>
      </Section>

      <Section>
        <Eyebrow>Get in touch</Eyebrow>
        <H2>Still need help?</H2>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">
          Write your question below, and the Propsell team replies within 1 working day. Include
          the phone number you use with Propsell. Never send your password or an OTP code.
        </p>
        <label className="mt-6 block max-w-2xl">
          <span className="sr-only">Your question</span>
          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell us what happened."
            className="w-full rounded-md border border-slate-300 px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a href={mail} className={btn}>
            Send to support
          </a>
          <span className="text-sm text-slate-600">
            Opens your email app, addressed to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </span>
        </div>
      </Section>
    </>
  )
}
