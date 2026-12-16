import { Eyebrow, H2, Hl, Lead, PageHero, Section, btn } from '../components/ui'
import { APP_URL } from '../lib/app'

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Getting started is <Hl>free.</Hl></>}
        lead="Create an account with your phone number, connect WhatsApp and see your first leads, listings and matches at no cost."
      >
        <a href={`${APP_URL}/signup`} className={`${btn} mt-8`}>
          Create account →
        </a>
      </PageHero>

      {/* shortcut: tokens, the calculator and referrals are left out until billing exists in the app. */}
      <Section tone="gray" className="grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Early access</Eyebrow>
          <H2>Free while we are in early access.</H2>
          <Lead>
            When paid pricing begins, it will be usage-based: no fixed plans, and you pay only for
            what you use. The rates will be published on this page before any charge.
          </Lead>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-semibold">Included today</h3>
          <ul className="mt-4 space-y-3 text-[15px] text-slate-700">
            {[
              'WhatsApp group reading for the groups you choose',
              'Leads and listings extracted from messages',
              'Matches between buyers and listings',
              'Rahaa, in English, Hindi and Marathi',
              'Web application and analytics',
            ].map((i) => (
              <li key={i} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                <span className="font-semibold text-brand-600">✓</span>
                {i}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  )
}
