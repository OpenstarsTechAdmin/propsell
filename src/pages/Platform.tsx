import { Eyebrow, H2, Hl, Lead, PageHero, Section, btn } from '../components/ui'
import { APP_URL } from '../lib/app'

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-2 text-[15px] text-slate-700">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
          {i}
        </li>
      ))}
    </ul>
  )
}

export default function Platform() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title={<>One Propsell. <Hl>Web and mobile.</Hl></>}
        lead="Propsell begins on the web. The account is created, WhatsApp is connected, and then the mobile app is installed. The WhatsApp connection is made only in the web application, so it is always the first step."
      />

      <Section tone="gray" className="grid items-center gap-12 lg:grid-cols-2">
        <div className="rounded-md border-[6px] border-black bg-white p-5" aria-hidden="true">
          <div className="h-3 w-1/3 rounded bg-brand-600" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {['Leads', 'Listings', 'Matches'].map((l) => (
              <div key={l} className="rounded border border-slate-200 p-3 text-sm font-medium">
                {l}
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 w-4/5 rounded bg-slate-200" />
            <div className="h-3 w-3/5 rounded bg-slate-200" />
          </div>
        </div>
        <div>
          <Eyebrow>Web application</Eyebrow>
          <H2>The full experience.</H2>
          <Lead>WhatsApp is connected and managed here, along with everything else in your account.</Lead>
          <Points
            items={[
              'Connect WhatsApp and choose groups',
              'All leads and listings, with filters',
              'Matches between buyers and listings',
              'Rahaa, the assistant',
              'Analytics, profile and settings',
            ]}
          />
          <a href={`${APP_URL}/login`} className={`${btn} mt-8`}>
            Open the web application →
          </a>
        </div>
      </Section>

      <Section className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Mobile application</Eyebrow>
          <H2>Made for brokers on the move.</H2>
          <Lead>Your records and Rahaa, in your pocket between site visits.</Lead>
          <Points
            items={[
              'A feed of new leads and listings',
              'Chat with Rahaa',
              'Share, mark contacted or close a lead in one tap',
            ]}
          />
        </div>
        <div className="mx-auto w-64 rounded-[2rem] border-[8px] border-black bg-slate-50 p-4" aria-hidden="true">
          <p className="text-sm font-semibold">Propsell</p>
          {[
            ['Lead · Wakad', '2 BHK · under 85L · Ready'],
            ['Listing · Baner', '3 BHK · 1.4 Cr'],
          ].map(([t, d]) => (
            <div key={t} className="mt-3 rounded-md border border-slate-200 bg-white p-3">
              <p className="text-sm font-semibold text-brand-600">{t}</p>
              <p className="text-xs text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="black" className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">Download</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Android and iOS apps are coming soon.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          Until then, everything works in the web application, on a computer or a phone browser.
        </p>
      </Section>
    </>
  )
}
