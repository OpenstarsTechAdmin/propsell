import { Card, CtaBand, Eyebrow, H2, Hl, PageHero, Section } from '../components/ui'
import { APP_URL } from '../lib/app'

const STEPS = [
  ['Create an account', 'Sign up with your phone number and the code we send by SMS, or with Google.'],
  ['Connect WhatsApp', 'In the web application, open Connect WhatsApp and scan the QR code from Linked Devices on your phone.'],
  ['Choose your groups', 'Pick the property groups Propsell should read. You can change the list at any time.'],
  ['See your records', 'Leads and listings appear as messages arrive, with matches between them.'],
]

export default function Learn() {
  return (
    <>
      <PageHero
        eyebrow="Learn"
        title={<>Get started in <Hl>minutes.</Hl></>}
        lead="An account begins with a phone number. WhatsApp is connected from the web application, the groups to be read are chosen, and the first matches appear within minutes."
      />

      <Section tone="gray">
        <Eyebrow>Getting started</Eyebrow>
        <H2>Four steps.</H2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="rounded-md border border-slate-200 bg-white p-6">
              <span className="text-3xl font-bold text-brand-600">{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-700">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <Eyebrow>Guides</Eyebrow>
        <H2>Step by step.</H2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Card title="Reading a lead or a listing">
            Each record shows the requirement or the property, budget or price, locality and size,
            with the original WhatsApp message beside it.
          </Card>
          <Card title="Area, budget and time filters">
            Narrow your records by locality, BHK, property type, price range, priority and time,
            such as today or this week.
          </Card>
          <Card title="Finding matches">
            Open a listing to see buyers that fit it, or a lead to see listings that fit the buyer.
            Matches follow the city, locality, budget and size on both sides.
          </Card>
          <Card title="Asking Rahaa">
            Ask about your leads and listings in English, Hindi or Marathi. Rahaa replies in the
            language you write in.
          </Card>
        </div>
      </Section>

      <CtaBand signupUrl={`${APP_URL}/signup`} />
    </>
  )
}
