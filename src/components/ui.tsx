import type { ReactNode } from 'react'

export const btn =
  'inline-flex items-center justify-center gap-2 rounded-md bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700'
export const btnOutline =
  'inline-flex items-center justify-center gap-2 rounded-md border border-brand-600 px-5 py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50'

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{children}</p>
  )
}

/** A blue word or phrase inside a headline. */
export function Hl({ children }: { children: ReactNode }) {
  return <span className="text-brand-600">{children}</span>
}

export function Section({
  children,
  tone = 'white',
  className = '',
}: {
  children: ReactNode
  tone?: 'white' | 'gray' | 'black'
  className?: string
}) {
  const bg = {
    white: 'bg-white',
    gray: 'border-y border-slate-200 bg-slate-50',
    black: 'bg-black text-white',
  }[tone]
  return (
    <section className={bg}>
      <div className={`mx-auto max-w-6xl px-5 py-16 lg:py-24 ${className}`}>{children}</div>
    </section>
  )
}

export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl ${className}`}>
      {children}
    </h2>
  )
}

export function Lead({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`mt-5 max-w-2xl text-lg leading-8 text-slate-700 ${className}`}>{children}</p>
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {lead && <Lead>{lead}</Lead>}
        {children}
      </div>
    </section>
  )
}

export function Card({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 text-[15px] leading-7 text-slate-700">{children}</div>
    </div>
  )
}

export function CtaBand({ signupUrl }: { signupUrl: string }) {
  return (
    <Section tone="black" className="text-center">
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
        Your next deal may already be <span className="text-brand-300">sitting in a group.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
        Create an account with your phone number and see your first matches in minutes.
      </p>
      <a
        href={signupUrl}
        className="mt-8 inline-flex rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50"
      >
        Create account →
      </a>
    </Section>
  )
}
