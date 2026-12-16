import { Eyebrow, H2, Hl, Lead, PageHero, Section, btnOutline } from '../components/ui'
import { OPENSTARS_URL } from '../lib/app'

const STAGES = [
  ['1 · Manual', 'Deals are kept in one organised place and the broker does the work.'],
  ['2 · Semi-auto', 'AI suggests matches and replies, and the broker approves.'],
  ['3 · Autonomous', 'AI runs the workflow, speaks to customers and closes the deal itself.'],
]

export default function Company() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title={<>Software for brokers who run on <Hl>WhatsApp.</Hl></>}
        lead="Propsell reads the groups brokers already use and keeps their deals in one place."
      />

      <Section tone="gray">
        <Eyebrow>Parent company</Eyebrow>
        <H2>Openstars Private Limited.</H2>
        <Lead>
          Propsell is a product of Openstars Private Limited, a company in Pune building vertical
          AI for real estate and other industries.
        </Lead>
        {OPENSTARS_URL && (
          <a href={OPENSTARS_URL} className={`${btnOutline} mt-8`} target="_blank" rel="noreferrer">
            Learn more about Openstars
          </a>
        )}
      </Section>

      <Section>
        <Eyebrow>Vision</Eyebrow>
        <H2>A vertical AI company, where AI does the work.</H2>
        <Lead>
          The vision is AI that does the work instead of only assisting. It grows in three stages,
          and a broker moves to the next only when the one before has earned trust.
        </Lead>
        <ol className="mt-10 grid items-end gap-4 md:grid-cols-3">
          {STAGES.map(([title, text], i) => (
            <li
              key={title}
              className={`rounded-md border p-6 ${i === 2 ? 'border-brand-600 bg-brand-600 text-white md:pb-24' : 'border-slate-200'} ${i === 1 ? 'md:pb-14' : ''}`}
            >
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className={`mt-2 text-[15px] leading-7 ${i === 2 ? 'text-white' : 'text-slate-700'}`}>{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-slate-600">
          Propsell today covers the first stage and part of the second: it organises deals and
          suggests matches, and the broker decides and replies.
        </p>
      </Section>
    </>
  )
}
