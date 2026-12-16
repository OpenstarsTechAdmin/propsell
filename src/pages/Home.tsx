import { Link } from 'react-router-dom'

import { Card, Eyebrow, H2, Hl, Lead, Section, btn, btnOutline } from '../components/ui'
import { APP_URL } from '../lib/app'

const MESSAGES = [
  ['Buyers group', 'Need 2 BHK Wakad, ready possession, under 85L'],
  ['Baner brokers', 'Anyone with flats in Baner?'],
  ['Pune resale', 'Good morning all'],
  ['Listings group', 'Ready 2 BHK Wakad, 82L, available now'],
]

const GROUPS = [
  'Wakad Buyers',
  'Baner Listings',
  'Hinjewadi Resale',
  'Builder Updates',
  'Pune East Brokers',
  'Kharadi Launches',
  'Channel Partners',
  'and many more',
]

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div>
            <Eyebrow>Property brokers in India</Eyebrow>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
              Property brokers do not lose deals because they are slow. They lose them because
              their entire business sits inside <Hl>WhatsApp groups.</Hl>
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/product" className={btn}>
                See how Propsell works →
              </Link>
              <a href={`${APP_URL}/signup`} className={btnOutline}>
                Create account
              </a>
            </div>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-5" aria-label="Example group messages">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              A broker’s morning
            </p>
            <ul className="mt-4 space-y-3">
              {MESSAGES.map(([group, text]) => (
                <li key={text} className="rounded-md border border-slate-200 bg-white px-4 py-3">
                  <span className="block text-xs font-semibold text-brand-600">{group}</span>
                  <span className="text-[15px]">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-slate-600">…and 200 more messages</p>
          </div>
        </div>
      </section>

      <Section tone="gray" className="grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Who this is about</Eyebrow>
          <H2>A broker with no office system.</H2>
          <Lead>
            A property broker in India works without an office system. Buyer requirements arrive
            in one group, listings in another, and builder inventory in a third. Most brokers
            belong to twenty, thirty, sometimes fifty groups, and every one of them is active
            from morning till night.
          </Lead>
        </div>
        <ul className="flex flex-wrap content-center gap-2.5">
          {GROUPS.map((g) => (
            <li key={g} className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium">
              {g}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Eyebrow>The problem</Eyebrow>
        <H2 className="max-w-4xl">
          A requirement is posted at eleven. By noon, <Hl>two hundred newer messages</Hl> sit on
          top of it.
        </H2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          <li className="rounded-md border border-slate-200 p-5">
            <b className="block text-2xl text-brand-600">10:00</b>
            In one group, a ready 2 BHK in Wakad is posted.
          </li>
          <li className="rounded-md border border-slate-200 p-5">
            <b className="block text-2xl text-brand-600">11:00</b>
            In another group, a buyer asks for exactly that flat.
          </li>
          <li className="rounded-md bg-black p-5 text-white">
            <b className="block text-2xl text-brand-300">12:00</b>
            Two hundred messages bury both. They never meet.
          </li>
        </ol>
        <Lead>
          The broker who needed the flat never sees it, and the broker who has the flat never
          hears about the buyer.
        </Lead>
      </Section>

      <Section tone="gray">
        <Eyebrow>How often it happens</Eyebrow>
        <H2>Every day, in every group, to every broker.</H2>
        <Lead>
          Each morning begins with scrolling back through the night’s messages, and each evening
          ends the same way. The scrolling never stops, because the next message is always one
          more chance to miss something.
        </Lead>
      </Section>

      <Section tone="black">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">What it costs</p>
        <H2>Hours lost, and deals lost with them.</H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ['Hours', 'spent every week scrolling and searching for one message.'],
            ['Deals', 'lost to a reply that came too late.'],
            ['Commission', 'gone with every deal that never met its buyer.'],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-white/25 pt-5">
              <p className="text-2xl font-bold text-brand-300">{t}</p>
              <p className="mt-2 text-slate-300">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>What brokers do about it</Eyebrow>
        <H2>Stars, notebooks and spreadsheets.</H2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card title="Star and forget">Starred messages pile up and are never opened again.</Card>
          <Card title="Copy into notebooks">
            Requirements are copied into notebooks and phone notes, and go stale in a day.
          </Card>
          <Card title="Ask again">
            The same question goes to the group again, until the group stops answering.
          </Card>
          <Card title="Build spreadsheets">
            Updating the sheet takes more time than the deals it is meant to protect.
          </Card>
        </div>
      </Section>

      <Section tone="gray">
        <Eyebrow>The real cause</Eyebrow>
        <H2 className="max-w-4xl">
          The groups are not the problem. They are where the deals are. The problem is that{' '}
          <Hl>no one can read thousands of messages a day</Hl> and still catch the one that
          matters.
        </H2>
        <Link to="/product" className={`${btn} mt-8`}>
          See how Propsell works →
        </Link>
      </Section>
    </>
  )
}
